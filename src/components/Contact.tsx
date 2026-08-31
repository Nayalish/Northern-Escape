"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";

const faqs = [
  {
    question: "Where do the tours depart from?",
    answer: "Our budget group tours depart from Karachi (with train or road travel options) and Islamabad (via luxury road transport). We also offer pickup coordinates for custom family trips directly from major airports.",
  },
  {
    question: "What is quad-sharing accommodation?",
    answer: "Quad-sharing means 4 travelers sharing a spacious, clean hotel room or cabin, which helps us offer the best budget rates. We also offer double-sharing (2 people per room) for couples or private groups for a slight additional fee.",
  },
  {
    question: "Are train tickets included in the packages?",
    answer: "Yes, for departures from Karachi, standard package prices include economy train tickets (Karachi to Islamabad and return). We also facilitate upgrades to AC Business class train packages upon request.",
  },
  {
    question: "Are these tours family and couple friendly?",
    answer: "Absolutely! Our custom escapes are designed specifically for families and couples, offering private transportation and premium accommodations. Our group tours are highly welcoming, safe, and family-friendly.",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "hunza",
    guests: "2",
    date: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    if (formData.name && formData.email && formData.phone && formData.date) {
      setIsSending(true);
      setErrorMessage("");

      try {
        const response = await fetch("https://formsubmit.co/ajax/M.bilalkhan6956@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            destination: formData.destination,
            guests: formData.guests,
            date: formData.date,
            notes: formData.notes || "None",
            _subject: `New Expedition Booking Request from ${formData.name}`,
          }),
        });

        if (response.ok) {
          setIsSubmitted(true);
          setFormData({
            name: "",
            email: "",
            phone: "",
            destination: "hunza",
            guests: "2",
            date: "",
            notes: "",
          });
        } else {
          const text = await response.text();
          throw new Error(text || "Failed to submit booking request to FormSubmit.");
        }
      } catch (err: unknown) {
        console.error("FormSubmit Error:", err);
        const errorMessageString = err instanceof Error ? err.message : String(err);
        setErrorMessage(
          errorMessageString || "Failed to submit booking request. Please try again."
        );
      } finally {
        setIsSending(false);
      }
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-dark-card/25 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Form & Info */}
          <div className="lg:col-span-7 space-y-12">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold block mb-2">Plan Your Expedition</span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4">Escape to the Peaks</h2>
              <p className="text-slate-400 font-light max-w-xl text-sm leading-relaxed">
                Connect with our expedition designers. Let us curate a customized itinerary that aligns perfectly with your parameters.
              </p>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/5">
              <div className="flex items-start space-x-3.5">
                <Mail className="w-5 h-5 text-primary mt-1" />
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Email Us</span>
                  <a href="mailto:mbilal.khan6957@gmail.com" className="text-sm font-medium text-white hover:text-primary transition-colors">
                    mbilal.khan6957@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <Phone className="w-5 h-5 text-primary mt-1" />
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Call / WhatsApp</span>
                  <a href="https://wa.me/923222531915" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white hover:text-primary transition-colors block">
                    0322-2531915
                  </a>
                  <a href="https://wa.me/923102114175" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white hover:text-primary transition-colors block">
                    0310-2114175
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-primary mt-1" />
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Departures</span>
                  <span className="text-sm font-medium text-white">
                    Karachi & Islamabad, Pakistan
                  </span>
                </div>
              </div>
            </div>

            {/* Booking Inquiry Form Card */}
            <div className="relative glass-panel rounded-3xl p-8 md:p-10 border border-white/5 shadow-2xl">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    action="https://formsubmit.co/M.bilalkhan6956@gmail.com"
                    method="POST"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs uppercase tracking-wider text-slate-400 font-medium">Full Name</label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-colors"
                          placeholder="e.g. Victoria Sterling"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs uppercase tracking-wider text-slate-400 font-medium">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-colors"
                          placeholder="e.g. victoria@domain.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-xs uppercase tracking-wider text-slate-400 font-medium">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-colors"
                          placeholder="e.g. +92 300 1234567"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="destination" className="text-xs uppercase tracking-wider text-slate-400 font-medium">Destination</label>
                        <select
                          id="destination"
                          value={formData.destination}
                          onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                          className="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors cursor-pointer"
                        >
                          <option value="hunza">Hunza Valley</option>
                          <option value="skardu">Skardu</option>
                          <option value="fairy-meadows">Fairy Meadows</option>
                          <option value="swat">Swat Valley</option>
                          <option value="naran">Naran Kaghan</option>
                          <option value="custom">Custom Itinerary</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="guests" className="text-xs uppercase tracking-wider text-slate-400 font-medium">Travelers</label>
                        <select
                          id="guests"
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                          className="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors cursor-pointer"
                        >
                          <option value="1">1 Person</option>
                          <option value="2">2 People</option>
                          <option value="3-4">3 - 4 People</option>
                          <option value="5-8">5 - 8 People</option>
                          <option value="9+">9+ Group</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="date" className="text-xs uppercase tracking-wider text-slate-400 font-medium">Preferred Date</label>
                        <input
                          type="date"
                          id="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-colors cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="notes" className="text-xs uppercase tracking-wider text-slate-400 font-medium">Tailored Requests (Optional)</label>
                      <textarea
                        id="notes"
                        rows={4}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-colors resize-none"
                        placeholder="Tell us about food options, chopper arrangements, guide languages, etc."
                      />
                    </div>

                    {errorMessage && (
                      <div className="text-red-400 text-xs font-medium bg-red-500/10 border border-red-500/20 rounded-xl p-3.5">
                        {errorMessage}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSending}
                      className={`w-full inline-flex items-center justify-center px-8 py-4 rounded-xl text-xs font-semibold uppercase tracking-widest text-black bg-primary hover:bg-white transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-white/20 cursor-pointer ${
                        isSending ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                    >
                      <span>{isSending ? "Sending Request..." : "Submit Booking Request"}</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-16 space-y-6"
                  >
                    <CheckCircle2 className="w-16 h-16 text-primary animate-pulse" />
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-white mb-2">Thank you!</h3>
                      <p className="text-slate-300 font-light text-sm max-w-sm leading-relaxed">
                        Your expedition request has been sent successfully. We will contact you shortly.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: FAQ Accordion */}
          <div className="lg:col-span-5 space-y-10 lg:pt-16">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold block mb-2">Common Queries</span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white">Frequently Asked</h3>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="border-b border-white/5 pb-4"
                >
                  <button
                    onClick={() => toggleFaq(i)}
                    className="w-full flex items-center justify-between text-left py-3 group cursor-pointer focus:outline-none"
                  >
                    <span className="font-serif font-bold text-slate-200 group-hover:text-primary transition-colors text-base md:text-lg">
                      {faq.question}
                    </span>
                    {openFaq === i ? (
                      <ChevronUp className="w-5 h-5 text-primary flex-shrink-0 ml-4" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors flex-shrink-0 ml-4" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-slate-400 font-light text-xs md:text-sm leading-relaxed py-2">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
