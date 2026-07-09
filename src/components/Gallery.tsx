/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';
import { galleryImages } from '../data/travelData';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Derive unique categories
  const categories = ['All', 'Students', 'Mountains', 'Cruises', 'Japan temples', 'Snow', 'Camping', 'Group photos'];

  // Filter images
  const filteredImages = activeFilter === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section id="gallery" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-blue-100/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#065F46] uppercase bg-[#ECFDF5] px-3 py-1 rounded-full font-bold inline-flex items-center space-x-1.5">
            <ImageIcon className="h-3.5 w-3.5 text-emerald-700" />
            <span>Student Vlog Archives</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Expeditions Gallery
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            Real snapshots captured by students, guides, and chaperones during our recent global programs. No models, just pure authentic experiences.
          </p>
        </div>

        {/* Filter categories tabs - horizontally scrollable on mobile */}
        <div className="flex overflow-x-auto pb-4 md:pb-0 justify-start md:justify-center items-center gap-2 custom-scrollbar mb-10 -mx-4 px-4 md:mx-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-wider transition-all flex-shrink-0 border uppercase font-mono ${
                activeFilter.toLowerCase() === cat.toLowerCase()
                  ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pinterest style Grid with responsive slots */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {filteredImages.map((img, index) => {
            // Find its matching index in the global list for the lightbox
            const globalIndex = galleryImages.findIndex(g => g.url === img.url);
            
            return (
              <motion.div
                key={img.url}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`relative group rounded-3xl overflow-hidden bg-white border border-slate-200 hover:border-slate-300 transition-all cursor-pointer shadow-sm ${img.spanClass || 'md:col-span-1 md:row-span-1'}`}
                onClick={() => setLightboxIndex(globalIndex)}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Glassy Overlay details appearing on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-sky-300 uppercase font-bold">
                        {img.category}
                      </span>
                      <h4 className="text-sm font-bold text-white tracking-tight mt-0.5 leading-tight">
                        {img.title}
                      </h4>
                    </div>
                    
                    <div className="rounded-full bg-white/90 shadow-sm p-2 text-blue-900">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-slate-950/95 backdrop-blur-md"
            />

            {/* Interactive Lightbox Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl flex flex-col"
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 rounded-full p-2 bg-white/90 shadow-sm border border-slate-200 text-slate-600 hover:text-slate-900 z-20 transition-colors"
                aria-label="Close photo details"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Main Photo Area */}
              <div className="relative aspect-video max-h-[70vh] bg-slate-950 flex items-center justify-center">
                <img
                  src={galleryImages[lightboxIndex].url}
                  alt={galleryImages[lightboxIndex].title}
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Footer Details block */}
              <div className="p-5 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <span className="inline-block rounded bg-blue-950 border border-blue-900/40 px-2.5 py-0.5 text-[10px] font-mono text-blue-400 uppercase tracking-wider">
                    {galleryImages[lightboxIndex].category}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1.5">
                    {galleryImages[lightboxIndex].title}
                  </h3>
                </div>

                {/* Navigation controls */}
                <div className="flex items-center space-x-3 text-xs">
                  <button
                    disabled={lightboxIndex === 0}
                    onClick={() => setLightboxIndex(prev => prev! - 1)}
                    className="px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-100 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="text-slate-400 font-mono text-xs">
                    {lightboxIndex + 1} / {galleryImages.length}
                  </span>
                  <button
                    disabled={lightboxIndex === galleryImages.length - 1}
                    onClick={() => setLightboxIndex(prev => prev! + 1)}
                    className="px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-100 disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
