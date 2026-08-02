"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote: "We booked the 10 Days Fairy Meadows & Hunza Valley Tour from Karachi. The train arrangements and coaster transport were extremely comfortable, and the jeep ride to Fairy Meadows was thrilling! Unbeatable value for Rs 70,000.",
    name: "Ayesha & Salman",
    location: "Karachi, Pakistan",
    trip: "Fairy Meadows & Hunza Adventure",
    initials: "AS",
    rating: 5,
  },
  {
    id: 2,
    quote: "The Skardu and Basho Valley budget tour was exceptionally well managed. The quad-sharing hotels were clean and located in beautiful scenic spots. Camping in the cold desert under a starry sky was an unforgettable experience!",
    name: "Zohaib Awan",
    location: "Rawalpindi, Pakistan",
    trip: "Skardu & Basho Valley Tour",
    initials: "ZA",
    rating: 5,
  },
  {
    id: 3,
    quote: "Customized a 7-day family tour to Swat Valley and Kalam with Northern Escape. The private coaster, route flexibilities, and hotel stays were perfect for our kids. Truly a premium experience at a very fair budget.",
    name: "Dr. Fahad & Family",
    location: "Karachi, Pakistan",
    trip: "Bespoke Family Escape",
    initials: "FF",
    rating: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const handlePrev = () => {
    setActive((active - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActive((active + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-dark-bg relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-emerald-accent/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Traveler Chronicles</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mt-3">Expedition Stories</h2>
          <div className="h-[1px] w-24 bg-primary mx-auto mt-6" />
        </div>

        {/* Carousel Container */}
        <div className="relative glass-panel rounded-3xl p-8 md:p-16 border border-white/5 shadow-2xl">
          <Quote className="absolute top-8 left-8 w-12 h-12 text-primary/10" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center text-center space-y-6"
            >
              {/* Stars */}
              <div className="flex items-center space-x-1 text-primary-light">
                {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote text */}
              <p className="font-serif text-lg md:text-2xl text-slate-200 font-light italic leading-relaxed max-w-3xl">
                &ldquo;{testimonials[active].quote}&rdquo;
              </p>

              {/* Avatar and Info */}
              <div className="flex items-center space-x-4 pt-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-primary-light flex items-center justify-center font-serif text-black font-bold text-lg shadow-lg shadow-primary/20">
                  {testimonials[active].initials}
                </div>
                <div className="text-left">
                  <h4 className="text-white font-serif font-bold text-base md:text-lg">{testimonials[active].name}</h4>
                  <p className="text-slate-400 text-xs tracking-wide">{testimonials[active].location}</p>
                  <span className="inline-block text-[10px] text-primary uppercase font-bold tracking-widest mt-1 border border-primary/20 bg-primary/5 px-2.5 py-0.5 rounded-full">
                    {testimonials[active].trip}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex justify-center items-center space-x-6 mt-12 border-t border-white/5 pt-8">
            <button
              onClick={handlePrev}
              className="p-3.5 rounded-full bg-white/5 text-slate-300 hover:text-black hover:bg-primary border border-white/5 transition-all duration-300 cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs text-slate-400 font-medium tracking-widest uppercase">
              {active + 1} / {testimonials.length}
            </span>
            <button
              onClick={handleNext}
              className="p-3.5 rounded-full bg-white/5 text-slate-300 hover:text-black hover:bg-primary border border-white/5 transition-all duration-300 cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
