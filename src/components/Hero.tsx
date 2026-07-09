/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plane, Compass, MapPin, Sparkles, Play, ShieldAlert, X, ChevronRight, Backpack } from 'lucide-react';

interface HeroProps {
  onOpenBooking: (tripId?: string) => void;
  onExploreTrips: () => void;
}

export default function Hero({ onOpenBooking, onExploreTrips }: HeroProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Floating icon animations
  const floatAnimation = (delay: number, duration = 4) => ({
    animate: {
      y: [0, -15, 0],
      rotate: [0, 5, -5, 0],
    },
    transition: {
      duration,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }
  });

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 pt-24 pb-16 md:pb-24">
      {/* Background Image with elegant overlay gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?auto=format&fit=crop&q=80&w=1920"
          alt="Students exploring mountain summits"
          className="h-full w-full object-cover opacity-10 scale-105 motion-safe:animate-[pulse_10s_ease-in-out_infinite]"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-50/70 to-slate-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-transparent to-slate-50/80" />
        
        {/* Soft glowing mesh circles in background */}
        <div className="absolute top-1/4 left-1/3 h-96 w-96 rounded-full bg-sky-100/40 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />
      </div>

      {/* Floating Travel Vectors */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden lg:block">
        <motion.div
          {...floatAnimation(0, 5)}
          className="absolute top-24 left-[10%] text-blue-900/15"
        >
          <Plane className="h-8 w-8 -rotate-12" />
        </motion.div>
        
        <motion.div
          {...floatAnimation(1.5, 6)}
          className="absolute bottom-28 left-[15%] text-blue-900/15"
        >
          <Backpack className="h-7 w-7" />
        </motion.div>

        <motion.div
          {...floatAnimation(0.8, 4.5)}
          className="absolute top-1/3 right-[35%] text-emerald-600/15"
        >
          <Compass className="h-6 w-6" />
        </motion.div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6 md:space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 rounded-full border border-emerald-100 bg-[#ECFDF5] px-4 py-1.5"
            >
              <Sparkles className="h-4 w-4 text-[#065F46]" />
              <span className="text-[10px] font-bold tracking-widest text-[#065F46] uppercase font-sans">
                The Gold Standard in Student Travel
              </span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-slate-900 leading-tight font-sans"
              >
                Explore the World.<br />
                <span className="text-blue-700">
                  Build Your Future.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-600 font-medium leading-relaxed"
              >
                Educational adventures, unforgettable experiences, and lifelong friendships for students aged 12–18. Curated by global scholars and safety experts.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                id="hero-explore-btn"
                onClick={onExploreTrips}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 rounded-full bg-blue-900 hover:bg-blue-850 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-900/10 transition-all hover:scale-105"
              >
                <span>Explore Trips</span>
                <ChevronRight className="h-4 w-4" />
              </button>
              
              <button
                id="hero-watch-btn"
                onClick={() => setIsVideoOpen(true)}
                className="w-full sm:w-auto flex items-center justify-center space-x-2.5 rounded-full border border-blue-900 bg-transparent hover:bg-blue-50/50 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-blue-900 transition-all"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-900">
                  <Play className="h-3 w-3 fill-current" />
                </div>
                <span>Watch Journey</span>
              </button>
            </motion.div>
          </div>

          {/* Right Floating Card Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: 'spring' }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-sm rounded-3xl border border-slate-100 bg-white/75 p-6 backdrop-blur-xl shadow-xl transition-all hover:border-slate-200">
              {/* Glass Reflection effect */}
              <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Status flag */}
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                    Next Departure
                  </div>
                  <div className="text-3xl">🇯🇵 🇸🇬</div>
                </div>
                <span className="flex items-center space-x-1.5 rounded-full bg-orange-100 px-3 py-1 text-[11px] font-bold text-orange-600 uppercase tracking-wider">
                  <ShieldAlert className="h-3 w-3" />
                  <span>Limited Seats</span>
                </span>
              </div>

              {/* Destination detail */}
              <div className="mt-4 space-y-1">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Japan & Singapore
                </h3>
                <p className="text-xs text-slate-500 font-mono tracking-wide mt-1 flex items-center space-x-1.5">
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                  <span>April 6 – April 14</span>
                  <span className="text-slate-300">•</span>
                  <span>9 Days</span>
                </p>
              </div>

              <div className="mt-5 space-y-3.5 text-xs text-slate-600">
                <p className="leading-relaxed">
                  Join our highly coveted double-capital spring exploration. Highlights include high-speed bullet trains, cherry blossoms in Kyoto, and future sustainability studies at Gardens by the Bay.
                </p>
                <div className="flex justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500 font-mono">
                  <span>Capacity: 25 Passengers</span>
                  <span className="text-emerald-600 font-semibold">Only 4 slots left!</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                id="hero-glass-cta-view"
                onClick={() => onOpenBooking('trip-1')}
                className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 py-3 mt-5 text-xs font-bold text-white transition-all shadow-sm shadow-blue-600/10"
              >
                View Details & Reserve
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Wave Divider at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden pointer-events-none z-10">
        <div className="absolute bottom-[-1px] left-0 right-0 h-12 bg-slate-50" style={{ clipPath: 'ellipse(60% 100% at 50% 100%)' }} />
      </div>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsVideoOpen(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            {/* Content card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 rounded-full p-2 bg-slate-100 text-slate-600 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
              
              {/* Responsive Video Container */}
              <div className="aspect-video bg-slate-950 flex items-center justify-center p-8">
                {/* Simulated high-quality video screen with beautiful photography */}
                <div className="relative h-full w-full rounded-2xl overflow-hidden flex items-center justify-center border border-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&q=80&w=1200"
                    alt="Tokyo night street"
                    className="absolute inset-0 h-full w-full object-cover opacity-50"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-950/40" />
                  <div className="relative z-10 text-center space-y-3.5 max-w-md p-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white animate-bounce shadow-lg">
                      <Play className="h-6 w-6 fill-current ml-0.5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">American School Expedition: Student Vlogs</h3>
                    <p className="text-xs text-slate-200">
                      Watch how Chloe, Justin, and Sarah unlocked global perspectives, built lifelong friendships, and stepped into their academic potentials.
                    </p>
                    <span className="text-[10px] font-mono text-slate-400 uppercase">Duration: 2 mins 45 secs</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
