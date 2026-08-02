"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Users, Star, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const packages = [
  {
    id: "fairy-hunza-adventure",
    title: "Fairy Meadows & Hunza Valley Adventure",
    category: "group",
    duration: "10 Days, 9 Nights",
    groupSize: "Solo / Quad Share",
    price: "PKR 70,000",
    rating: 4.9,
    reviews: 133,
    image: "/images/fairy-meadows.png",
    region: "Gilgit-Baltistan",
    description: `🚐 Departure from Karachi / Islamabad
🏨 Comfortable hotel & hut stays
📸 Instagram-worthy scenic spots
🔥 Bonfire nights & nature vibes
🧭 Complete guided tour included

🌄 Destinations Covered:
Fairy Meadows • Nanga Parbat View • Hunza Valley • Attabad Lake • Passu Cones • Hussaini Bridge • Khunjerab (optional)`
  },
  {
    id: "family-customized-escape",
    title: "Personalized Family Adventure",
    category: "family",
    duration: "Custom Days",
    groupSize: "Families & Couples",
    price: "PKR 70,000",
    rating: 5.0,
    reviews: 85,
    image: "/images/naran.png",
    region: "Northern Valleys",
    description: `From the magical valleys of Naran, Skardu & Basho to the breathtaking roads of Babusar Top and the historical beauty of Shigar Fort — every moment will become a memory for life. 📸✨

✅ Family Friendly Tours
✅ Flexible Customized Packages
✅ Train & Road Travel Options
✅ Comfortable Stays & Sightseeing
✅ Perfect for Families, Couples & Groups

📍Northern Pakistan Awaits You!
Book your personalized family adventure now before seats get full.`
  },
  {
    id: "budget-skardu-basho",
    title: "Skardu & Basho Valley Standard Tour",
    category: "group",
    duration: "10 Days, 9 Nights",
    groupSize: "Quad Sharing",
    price: "PKR 75,000",
    rating: 4.8,
    reviews: 92,
    image: "/images/skardu.png",
    region: "Baltistan Region",
    description: `Explore the beauty of Naran, Babusar, Skardu, Basho & Shigar without breaking the bank 🌄💙
💸 STANDARD PACKAGE – PKR 75,000 ONLY

✔️ Quad Sharing (4 persons per room)
✔️ Train (Karachi ↔ Islamabad – Economy) 🚆
✔️ All Transport (Coaster) 🚌
✔️ Hotel Stay 🏨
✔️ Breakfast & Dinner 🍽️
✔️ Guided Tour
🏔️ 10 Days | Karachi to Karachi`
  },
  {
    id: "hunza-executive-bus",
    title: "Hunza Valley Executive Bus Return",
    category: "trek",
    duration: "7 Days, 6 Nights",
    groupSize: "Executive Bus",
    price: "PKR 59,999",
    rating: 4.9,
    reviews: 64,
    image: "/images/hunza.png",
    region: "Hunza & Karakoram",
    description: `7 Days | 6 Nights | Karachi Return by Executive Bus

Experience the breathtaking beauty of Babusar Top, Hunza Valley, Attabad Lake, Passu Cones, Hussaini Bridge & Khunjerab Pass — all in one unforgettable journey!

💰 Only Rs. 59,999/- per person
🚌 Executive Bus Return Ticket Included
🏨 Hotel Accommodation
🍽️ Breakfast & Dinner
📸 All Major Sightseeing Covered`
  }
];

export default function Packages() {
  const [filter, setFilter] = useState("all");

  const filteredPackages =
    filter === "all"
      ? packages
      : packages.filter((pkg) => pkg.category === filter);

  const categories = [
    { id: "all", label: "All Packages" },
    { id: "group", label: "Budget Group Tours" },
    { id: "family", label: "Custom Escapes" },
    { id: "trek", label: "Adventure Treks" },
  ];

  return (
    <section id="packages" className="py-24 md:py-32 bg-dark-card/30 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
              Signature Journeys
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mt-3">
              Expedition Catalog
            </h2>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  filter === cat.id
                    ? "bg-primary text-black shadow-lg shadow-primary/20"
                    : "bg-white/5 text-slate-300 border border-white/5 hover:border-white/10 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Packages Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={pkg.id}
                className="group flex flex-col xl:flex-row rounded-3xl overflow-hidden glass-panel border border-white/5 hover:border-primary/20 transition-all duration-500 shadow-2xl"
              >
                {/* Image Section */}
                <div className="relative w-full xl:w-2/5 h-64 xl:h-auto min-h-[250px] overflow-hidden">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 z-10 px-3.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider bg-black/70 text-primary border border-primary/20 backdrop-blur-sm">
                    {pkg.category === "group" ? "Group Tour" : pkg.category === "family" ? "Custom Escape" : "Adventure Trek"}
                  </span>
                </div>

                {/* Content Section */}
                <div className="flex-1 p-8 flex flex-col justify-between">
                  <div>
                    {/* Region and Rating */}
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="text-slate-400 font-medium">{pkg.region}</span>
                      <div className="flex items-center text-primary-light">
                        <Star className="w-3.5 h-3.5 fill-primary text-primary mr-1" />
                        <span className="font-semibold text-white mr-1">{pkg.rating.toFixed(1)}</span>
                        <span className="text-slate-400">({pkg.reviews})</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                      {pkg.title}
                    </h3>

                    {/* Trip details */}
                    <div className="grid grid-cols-2 gap-4 mb-5 pb-5 border-b border-white/5">
                      <div className="flex items-center space-x-2 text-xs text-slate-300">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{pkg.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-300">
                        <Users className="w-4 h-4 text-primary" />
                        <span>{pkg.groupSize}</span>
                      </div>
                    </div>

                    {/* Package Description */}
                    <div className="text-xs text-slate-300 whitespace-pre-line leading-relaxed mb-6 font-light">
                      {pkg.description}
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 tracking-wider block">Investment</span>
                      <span className="text-2xl font-bold text-white">{pkg.price} {pkg.price !== "Custom" && <span className="text-xs font-light text-slate-400">/ traveler</span>}</span>
                    </div>
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center p-3.5 rounded-full bg-white/5 group-hover:bg-primary text-white group-hover:text-black border border-white/10 group-hover:border-transparent transition-all duration-500 hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
