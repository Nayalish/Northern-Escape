"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, HeartHandshake, Compass } from "lucide-react";

const pillars = [
  {
    icon: Compass,
    title: "Bespoke Family Escapes",
    desc: "Custom travel itineraries crafted specifically for your group size, duration, and preferences. Cover Swat, Kalam, Neelum Valley, or Hunza in complete privacy.",
  },
  {
    icon: Award,
    title: "Smart-Budget Value",
    desc: "Get the absolute best value-for-money trips. High-standard quad sharing hotel rooms, clean log huts at Fairy Meadows, and comfortable glamping coordinates.",
  },
  {
    icon: ShieldCheck,
    title: "Experienced Guiding",
    desc: "With 133+ travel logs under our belt, we guarantee safe journeys. Our tour coordinators, certified drivers, and first-aid kits secure every mile of your road.",
  },
  {
    icon: HeartHandshake,
    title: "End-to-End Transport",
    desc: "Full departure support from Karachi (train and road options) and Islamabad. Coaster transfers, standard economy train tickets, and local 4x4 jeep safaris are all covered.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-dark-card/30 relative overflow-hidden">
      {/* Subtle details */}
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-primary/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Story Telling Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-[0.3em] text-primary font-semibold block"
            >
              Our Philosophy
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight"
            >
              Crafting Smart-Budget Travel Experiences
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="h-[1px] w-24 bg-primary"
            />
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-slate-300 font-light tracking-wide leading-relaxed pt-2"
            >
              Northern Escape is a specialized tour operator bridging the gap between raw, majestic mountain adventure and comfortable, smart-budget group travel. From the shores of Karachi to the soaring peaks of Hunza and Fairy Meadows, we curate memories that stand the test of time.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-slate-400 text-sm font-light tracking-wide leading-relaxed"
            >
              Whether you are joining our budget quad-sharing group tours, mapping a custom honeymoon escape, or arranging a private family vacation in Skardu, Swat, or Neelum Valley, we handle all the logistics—including train bookings, coasters, local jeeps, and hotel coordinates.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="pt-6"
            >
              <a
                href="#contact"
                className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-primary border-b border-primary hover:text-white hover:border-white transition-colors duration-300 pb-1"
              >
                <span>Read Our Full Story</span>
                <span>&rarr;</span>
              </a>
            </motion.div>
          </div>

          {/* Pillars Column */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="p-6 rounded-2xl glass-panel border border-white/5 hover:border-primary/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 border border-primary/20">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white mb-2">{pillar.title}</h3>
                  <p className="text-slate-400 text-xs font-light tracking-wide leading-relaxed">{pillar.desc}</p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
