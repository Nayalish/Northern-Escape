"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Compass, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Initialize theme state on mount
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setTheme("dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setTheme("light");
    }
  };

  // Monitor scroll level to transition background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Destinations", href: "#destinations" },
    { label: "Packages", href: "#packages" },
    { label: "Gallery", href: "#gallery" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? "bg-dark-bg/85 backdrop-blur-lg border-b border-white/5 py-4 shadow-xl"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
      >
        <div className="w-full px-6 md:px-12 flex items-center justify-between">
          {/* Logo container */}
          <div className="flex-1 flex justify-start">
            <a
              href="#home"
              className="flex items-center space-x-2 group focus:outline-none mr-4 md:mr-0"
              aria-label="Northern Escape Home"
            >
              <Compass className="w-6 h-6 md:w-8 md:h-8 text-primary transition-transform duration-700 group-hover:rotate-180" />
              <span className="font-serif text-sm sm:text-base md:text-2xl font-bold tracking-wider text-white whitespace-nowrap">
                NORTHERN <span className="text-primary font-light">ESCAPE</span>
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center gap-5 xl:gap-8 flex-shrink-0">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium tracking-wide text-slate-300 hover:text-primary transition-colors duration-300 uppercase"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Button & Menu Icon & Theme Toggle */}
          <div className="flex-1 flex items-center justify-end space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:text-primary hover:bg-white/15 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? (
                <Sun className="w-4.5 h-4.5" />
              ) : (
                <Moon className="w-4.5 h-4.5" />
              )}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-black bg-primary hover:bg-white transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-primary/20 hover:shadow-white/20 whitespace-nowrap"
            >
              Book Now
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white hover:text-primary transition-colors duration-300 focus:outline-none p-1"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-dark-bg/98 backdrop-blur-2xl lg:hidden flex flex-col justify-center px-8 md:px-16"
          >
            <nav className="flex flex-col space-y-6 text-center">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-serif text-white hover:text-primary transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                className="pt-6"
              >
                <a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider text-black bg-primary hover:bg-white transition-all duration-300 w-full max-w-xs shadow-xl shadow-primary/20"
                >
                  Book Your Escape
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
