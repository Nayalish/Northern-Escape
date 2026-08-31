"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import Image from "next/image";

const images = [
  { id: 1, src: "/images/hunza.png", title: "Autumn Splendor in Hunza", location: "Hunza Valley" },
  { id: 2, src: "/images/skardu.png", title: "Katpana Cold Desert Dunes", location: "Skardu" },
  { id: 3, src: "/images/fairy-meadows.png", title: "Nanga Parbat at Fairy Meadows", location: "Fairy Meadows" },
  { id: 4, src: "/images/swat.png", title: "Rushing Waters of Swat", location: "Swat Valley" },
  { id: 5, src: "/images/naran.png", title: "Lake Saif-ul-Muluk Reflection", location: "Naran Kaghan" },
  { id: 6, src: "/images/deosai.png", title: "Sunset over Deosai Plains", location: "Deosai National Park" },
];

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  const handlePrev = () => {
    if (index !== null) {
      setIndex((index - 1 + images.length) % images.length);
    }
  };

  const handleNext = () => {
    if (index !== null) {
      setIndex((index + 1) % images.length);
    }
  };

  return (
    <section id="gallery" className="py-24 md:py-32 bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Visual Archives</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mt-3">Cinematic Moments</h2>
          <div className="h-[1px] w-24 bg-primary mx-auto mt-6" />
        </div>

        {/* Masonry-like Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              className="relative break-inside-avoid rounded-2xl overflow-hidden group cursor-pointer border border-white/5 shadow-lg bg-dark-card"
              onClick={() => setIndex(i)}
            >
              <Image
                src={img.src}
                alt={img.title}
                width={800}
                height={600}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                <Maximize2 className="absolute top-4 right-4 w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100" />
                <span className="text-[10px] text-primary uppercase font-bold tracking-widest mb-1">{img.location}</span>
                <h3 className="text-white text-base font-serif font-bold">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md always-light"
          >
            {/* Close Button */}
            <button
              onClick={() => setIndex(null)}
              className="absolute top-6 right-6 z-55 text-white hover:text-primary transition-colors duration-300 p-2 focus:outline-none cursor-pointer"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-6 text-white hover:text-primary transition-colors duration-300 p-2 focus:outline-none hidden md:block cursor-pointer"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-6 text-white hover:text-primary transition-colors duration-300 p-2 focus:outline-none hidden md:block cursor-pointer"
            >
              <ChevronRight className="w-10 h-10" />
            </button>

            {/* Interactive Image Display */}
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-5xl max-h-[80vh] flex flex-col items-center"
            >
              <Image
                src={images[index].src}
                alt={images[index].title}
                width={1200}
                height={900}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
              
              {/* Subtitles */}
              <div className="text-center mt-4">
                <span className="text-xs text-primary uppercase font-bold tracking-widest">{images[index].location}</span>
                <h4 className="text-white text-lg font-serif font-medium mt-1">{images[index].title}</h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
