/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Tag, ArrowRight, Star, X, Check, Globe } from 'lucide-react';
import { destinations } from '../data/travelData';
import { Destination } from '../types';

interface DestinationsProps {
  onOpenBooking: (tripId?: string) => void;
}

export default function Destinations({ onOpenBooking }: DestinationsProps) {
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);

  // Helper mapping destinations to their corresponding upcoming timeline trip ID
  const getTimelineTripId = (destId: string) => {
    switch (destId) {
      case 'japan': return 'trip-1';
      case 'europe-tour': return 'trip-2';
      case 'switzerland': return 'trip-4';
      default: return 'trip-1'; // fallback to first
    }
  };

  return (
    <section id="destinations" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/3 left-0 h-96 w-96 rounded-full bg-sky-100/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 h-96 w-96 rounded-full bg-emerald-100/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[11px] font-mono tracking-[0.2em] text-blue-600 uppercase font-bold bg-blue-50 px-3 py-1 rounded-full inline-block"
          >
            Curated Expeditions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight"
          >
            Featured Student Destinations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-slate-500 max-w-xl mx-auto"
          >
            Our expeditions merge scholastic growth, certified safety, and breathtaking sightseeing into immersive global adventures.
          </motion.p>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, i) => {
            return (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative flex flex-col rounded-3xl border border-slate-100 bg-slate-50/50 overflow-hidden shadow-sm hover:border-slate-200 hover:shadow-md transition-all"
              >
                {/* Image Wrapper */}
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  <img
                    src={dest.images[0]}
                    alt={`${dest.title} landscape`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Top overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  {/* Badges on image */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 max-w-[85%]">
                    <span className="flex items-center space-x-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-blue-900 shadow-sm">
                      <Clock className="h-3 w-3 text-blue-900" />
                      <span>{dest.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-amber-600 shadow-sm">
                      <Star className="h-3 w-3 fill-current" />
                      <span>{dest.rating.toFixed(1)}</span>
                    </span>
                  </div>

                  {/* Title directly on bottom of image for a clean layout */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-sky-300 uppercase block">
                      {dest.subtitle}
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-tight mt-0.5">
                      {dest.title}
                    </h3>
                  </div>
                </div>

                {/* Card Info Content */}
                <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                  {/* Bullet Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {dest.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-semibold text-slate-500 bg-slate-100 rounded-md px-2 py-0.5">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Card bottom details */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase block">Land Package</span>
                      <div className="text-xl font-bold text-slate-900">
                        ${dest.price} <span className="text-xs font-normal text-slate-500">USD</span>
                      </div>
                    </div>
                    
                    <button
                      id={`learn-more-${dest.id}`}
                      onClick={() => setSelectedDest(dest)}
                      className="flex items-center space-x-1.5 rounded-full border border-blue-900 bg-transparent hover:bg-blue-50 px-4 py-2 text-xs font-bold text-blue-900 transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Slide-over Sheet for Selected Destination */}
      <AnimatePresence>
        {selectedDest && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Overlay background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDest(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Slide over details container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative z-10 w-full max-w-lg overflow-y-auto bg-white border-l border-slate-200 shadow-2xl flex flex-col justify-between"
            >
              {/* Header Image Header */}
              <div>
                <div className="relative h-64 md:h-72">
                  <img
                    src={selectedDest.images[1] || selectedDest.images[0]}
                    alt={selectedDest.title}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                  
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedDest(null)}
                    className="absolute top-4 right-4 rounded-full p-2 bg-white/90 text-slate-600 hover:text-slate-900 shadow-sm border border-slate-200 transition-colors"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>

                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-xs font-mono font-bold tracking-widest text-sky-300 uppercase">
                      {selectedDest.subtitle}
                    </span>
                    <h3 className="text-3xl font-bold text-white tracking-tight mt-1">
                      {selectedDest.title} Expedition
                    </h3>
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 md:p-8 space-y-6">
                  {/* Stats line */}
                  <div className="flex items-center justify-between border-y border-slate-100 py-3.5 text-xs text-slate-600">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span className="font-semibold">{selectedDest.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-amber-500 fill-current" />
                      <span className="font-semibold">{selectedDest.rating.toFixed(1)} Parent Rating</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Globe className="h-4 w-4 text-emerald-600" />
                      <span className="font-semibold text-emerald-600">All-Inclusive</span>
                    </div>
                  </div>

                  {/* Overview */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                      Curriculum Overview
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">
                      {selectedDest.description}
                    </p>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                      Academic Highlights
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedDest.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start space-x-2.5 text-xs text-slate-600 font-medium">
                          <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 flex-shrink-0 mt-0.5">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Quick Photo Carousel */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                      Location Gallery
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      {selectedDest.images.map((img, index) => (
                        <div key={index} className="h-16 overflow-hidden rounded-lg bg-slate-100">
                          <img
                            src={img}
                            alt={`${selectedDest.title} visual sub ${index}`}
                            className="h-full w-full object-cover transition-opacity hover:opacity-80"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action and pricing block at bottom */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Land Package Cost</span>
                  <div className="text-2xl font-bold text-slate-900">
                    ${selectedDest.price}
                    <span className="text-xs font-normal text-slate-500 block mt-0.5">All activities, lodges & meals</span>
                  </div>
                </div>

                <button
                  id="slideover-book-btn"
                  onClick={() => {
                    const id = getTimelineTripId(selectedDest.id);
                    setSelectedDest(null);
                    onOpenBooking(id);
                  }}
                  className="rounded-full bg-blue-900 hover:bg-blue-850 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:scale-[1.03]"
                >
                  Reserve a Seat
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
