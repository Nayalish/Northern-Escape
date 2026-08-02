"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Calendar, ChevronDown } from "lucide-react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState<string>("");

  useEffect(() => {
    // Determine screen size on client mount
    const isMobile = window.innerWidth < 768;
    setVideoSrc(isMobile ? "/videos/hero-bg-mobile.mp4" : "/videos/hero-bg.mp4");

    // Set up resize listener to swap sources
    const handleResize = () => {
      const currentIsMobile = window.innerWidth < 768;
      const targetSrc = currentIsMobile ? "/videos/hero-bg-mobile.mp4" : "/videos/hero-bg.mp4";
      setVideoSrc((prev) => {
        if (prev !== targetSrc) {
          return targetSrc;
        }
        return prev;
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Guarantee play when source changes
  useEffect(() => {
    const video = videoRef.current;
    if (video && videoSrc) {
      video.load();
      video.play().catch((err) => {
        console.warn("Autoplay was prevented by browser policies: ", err);
      });
    }
  }, [videoSrc]);

  return (
    <section
      id="home"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        src={videoSrc || undefined}
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-80"
      />

      {/* Dark Overlay with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-black/40 to-black/60 z-10" />

      {/* Hero Content */}
      <div className="relative z-20 text-center px-4 sm:px-6 max-w-4xl mx-auto flex flex-col items-center">
        {/* Subtitle Accent */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex items-center space-x-2 mb-4 sm:mb-6"
        >
          <span className="h-[1px] w-6 sm:w-12 bg-primary"></span>
          <span className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary">
            The Pinnacle of Adventure
          </span>
          <span className="h-[1px] w-6 sm:w-12 bg-primary"></span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="font-serif text-[2.25rem] sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-4 sm:mb-6 leading-tight sm:leading-[1.1]"
        >
          Northern <span className="text-stroke font-light">Escape</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="text-sm sm:text-base md:text-xl text-slate-300 max-w-2xl font-light tracking-wide leading-relaxed mb-8 sm:mb-10"
        >
          Discover Pakistan&apos;s legendary peaks, emerald valleys, and luxury alpine retreats. Curated premium expeditions crafted for the sophisticated explorer.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xs sm:max-w-none"
        >
          <a
            href="#packages"
            className="inline-flex items-center justify-center px-8 py-4 w-full sm:w-auto rounded-full text-xs font-semibold uppercase tracking-wider text-black bg-primary hover:bg-white transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-primary/25"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Explore Expeditions
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center px-8 py-4 w-full sm:w-auto rounded-full text-xs font-semibold uppercase tracking-wider text-white border border-white/20 hover:border-primary hover:text-primary backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
          >
            <Play className="w-4.5 h-4.5 mr-2 text-primary" />
            Watch Film
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer"
        onClick={() => {
          document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-slate-400 mb-2">Scroll Down</span>
        <ChevronDown className="w-5 h-5 text-primary animate-bounce" />
      </motion.div>
    </section>
  );
}
