"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, MapPin, Wind, Sun, X } from "lucide-react";
import Image from "next/image";

const destinations = [
  {
    id: "hunza",
    name: "Hunza Valley",
    region: "Karakoram Range",
    image: "/images/pic1.jpg",
    altitude: "2,438m",
    season: "Apr - Oct",
    description: "A legendary mountain valley flanked by the soaring Rakaposhi and Ladyfinger peaks. Famous for its vibrant autumn hues, ancient stone forts, and hospitable cultures.",
    highlights: ["Altit & Baltit Forts", "Attabad Lake", "Karimabad Bazaar"],
    fitMode: "contain",
  },
  {
    id: "skardu",
    name: "Skardu",
    region: "Baltistan / K2 Gateway",
    image: "/images/pic2.jpg",
    altitude: "2,228m",
    season: "May - Sep",
    description: "The gateway to the world's highest peaks, featuring the surreal Katpana cold desert dunes, quiet reflection lakes, and the convergence of the Indus and Shigar rivers.",
    highlights: ["Katpana Cold Desert", "Deosai Plains", "Shangrila Lake"],
    fitMode: "contain",
  },
  {
    id: "fairy-meadows",
    name: "Fairy Meadows",
    region: "Himalayas",
    image: "/images/pic3.jpg",
    altitude: "3,300m",
    season: "Jun - Aug",
    description: "Lush alpine pastures nestled at the base of the killer mountain, Nanga Parbat. A dreamy campsite offering dramatic close-up views of glaciers and giant peaks.",
    highlights: ["Nanga Parbat Base Camp", "Reflection Lake", "Pine Forests"],
    fitMode: "contain",
  },
  {
    id: "swat",
    name: "Swat Valley",
    region: "Hindu Kush",
    image: "/images/pic4.jpg",
    altitude: "984m",
    season: "Mar - Nov",
    description: "Often referred to as the Switzerland of the East. Famed for its rushing turquoise waters, thick pine woods, archaeological gems, and alpine ski resorts.",
    highlights: ["Malam Jabba Ski Resort", "Fizagat Park", "Kalam Valley"],
    fitMode: "contain",
  },
  {
    id: "naran",
    name: "Naran Kaghan",
    region: "Himalayas",
    image: "/images/pic5.webp",
    altitude: "2,409m",
    season: "May - Oct",
    description: "A gorgeous glacier-carved valley featuring the mystical Lake Saif-ul-Muluk, steep meadows, and Babusar Pass offering panoramic vistas of the high ranges.",
    highlights: ["Lake Saif-ul-Muluk", "Babusar Top", "Lulusar Lake"],
    fitMode: "cover",
  },
];

export default function Destinations() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveImageIndex(null);
      }
    };
    if (activeImageIndex !== null) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImageIndex]);

  return (
    <section id="destinations" className="py-24 md:py-32 bg-dark-bg relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-emerald-accent/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] text-primary font-semibold"
          >
            Curated Escapes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-white mt-3"
          >
            Majestic Frontiers
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="h-[1px] w-24 bg-primary mx-auto mt-6"
          />
        </div>

        {/* Grid of destinations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative flex flex-col justify-end h-[500px] rounded-3xl overflow-hidden glass-panel border border-white/5 hover:border-primary/30 transition-colors duration-500 shadow-2xl"
            >
              {/* Image Container */}
              <div
                onClick={() => setActiveImageIndex(index)}
                className={`absolute inset-0 img-zoom-container z-0 ${
                  dest.fitMode === "contain"
                    ? "flex items-center justify-center bg-black/20 p-2 cursor-zoom-in"
                    : "cursor-zoom-in"
                }`}
              >
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                  className={`${
                    dest.fitMode === "contain" ? "object-contain" : "object-cover"
                  } opacity-70 group-hover:opacity-85 transition-all duration-700`}
                />
                {/* Black to transparent gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent z-10 pointer-events-none" />
              </div>

              {/* Card Contents */}
              <div className="relative z-20 p-8 flex flex-col justify-end w-full">
                {/* Region & Badges */}
                <div className="flex items-center space-x-2 text-[10px] text-primary uppercase font-bold tracking-wider mb-2">
                  <MapPin className="w-3 h-3 text-primary-light" />
                  <span>{dest.region}</span>
                </div>

                {/* Name */}
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-3">
                  {dest.name}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm font-light tracking-wide leading-relaxed mb-5 opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-32 transition-all duration-700 overflow-hidden">
                  {dest.description}
                </p>

                {/* Quick Info Tags */}
                <div className="flex items-center space-x-4 border-t border-white/10 pt-4 mt-2">
                  <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                    <Wind className="w-3.5 h-3.5 text-primary" />
                    <span>{dest.altitude}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                    <Sun className="w-3.5 h-3.5 text-primary" />
                    <span>{dest.season}</span>
                  </div>
                </div>

                {/* Action CTA */}
                <div className="mt-4 flex items-center space-x-2 text-xs font-semibold uppercase text-primary tracking-widest cursor-pointer opacity-100 group-hover:text-white transition-colors duration-300">
                  <span>Explore Packages</span>
                  <Compass className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImageIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm cursor-zoom-out always-light"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImageIndex(null)}
              className="absolute top-6 right-6 z-55 text-white hover:text-primary transition-colors duration-300 p-2 focus:outline-none cursor-pointer"
              aria-label="Close Preview"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Image Wrapper */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-full max-h-[85vh] flex flex-col items-center cursor-default"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={destinations[activeImageIndex].image}
                alt={destinations[activeImageIndex].name}
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl border border-white/10"
              />
              
              <div className="text-center mt-4">
                <span className="text-xs text-primary uppercase font-bold tracking-widest">
                  {destinations[activeImageIndex].region}
                </span>
                <h4 className="text-white text-lg font-serif font-medium mt-1">
                  {destinations[activeImageIndex].name}
                </h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
