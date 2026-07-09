/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, DollarSign, BookmarkCheck, ArrowRight } from 'lucide-react';
import { upcomingTrips } from '../data/travelData';

interface TimelineProps {
  onOpenBooking: (tripId?: string) => void;
}

export default function Timeline({ onOpenBooking }: TimelineProps) {
  
  // Custom badges helper
  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'expedition':
        return 'border-blue-100 bg-blue-50 text-blue-900';
      case 'camp':
        return 'border-emerald-100 bg-emerald-50 text-emerald-700';
      case 'party':
        return 'border-indigo-100 bg-indigo-50 text-indigo-700';
      default:
        return 'border-slate-100 bg-slate-50 text-slate-600';
    }
  };

  return (
    <section id="timeline" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Decorative vertical background line */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-slate-100 hidden lg:block" />

      {/* Decorative ambient glowing circle */}
      <div className="absolute top-1/2 left-0 h-96 w-96 rounded-full bg-sky-100/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] font-mono tracking-[0.2em] text-blue-600 uppercase font-bold bg-blue-50 px-3 py-1 rounded-full inline-block">
            Departures Schedule
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Upcoming Trips & Summits
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            Review departure dates and real-time seat availability below. Register early to secure academic credits and travel visas.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-12 lg:space-y-0 relative">
          {upcomingTrips.map((trip, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={trip.id} className="grid grid-cols-1 lg:grid-cols-12 items-center relative">
                {/* Center circle marker on desktop */}
                <div className="absolute left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-white border-2 border-blue-900 shadow-sm z-20 hidden lg:block" />

                {/* Left block */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:text-right' : 'lg:order-last lg:text-left'} space-y-3`}>
                  {isEven ? (
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.5 }}
                      className="space-y-2.5 p-1"
                    >
                      <span className={`inline-block rounded-full border px-3 py-0.5 text-[9px] font-bold uppercase tracking-wider ${getTypeBadge(trip.type)}`}>
                        {trip.type}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">
                        {trip.title}
                      </h3>
                      <p className="text-xs text-slate-500 max-w-md lg:ml-auto font-medium">
                        {trip.description}
                      </p>
                    </motion.div>
                  ) : (
                    <div className="hidden lg:block" /> // empty column for offset on desktop
                  )}
                </div>

                {/* Spacing gap column */}
                <div className="lg:col-span-2 hidden lg:block" />

                {/* Right block / Card container */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-last' : 'lg:text-left'} mt-4 lg:mt-0`}>
                  {!isEven ? (
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.5 }}
                      className="space-y-2.5 p-1 lg:hidden" // show copy on mobile only if not even
                    >
                      <span className={`inline-block rounded-full border px-3 py-0.5 text-[9px] font-bold uppercase tracking-wider ${getTypeBadge(trip.type)}`}>
                        {trip.type}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">
                        {trip.title}
                      </h3>
                      <p className="text-xs text-slate-500 max-w-md font-medium">
                        {trip.description}
                      </p>
                    </motion.div>
                  ) : null}

                  {/* Glassmorphic timeline card */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="rounded-3xl border border-slate-100 bg-slate-50/50 p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition-all hover:border-slate-200"
                  >
                    <div className="space-y-3">
                      {/* Date & Duration Info */}
                      <div className="flex items-center space-x-2 text-xs text-slate-500">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <span className="font-semibold text-slate-950">{trip.date}</span>
                        <span className="text-slate-300">•</span>
                        <span className="font-mono text-[11px] bg-white border border-slate-100 shadow-sm rounded px-2 py-0.5">{trip.duration}</span>
                      </div>

                      {/* Seats indicator */}
                      <div className="flex items-center space-x-2 text-xs">
                        <Users className="h-4 w-4 text-slate-400" />
                        <span className="text-slate-500 font-medium">Seats remaining:</span>
                        <span className={`font-bold rounded-md px-2 py-0.5 text-[11px] border ${
                          trip.seatsLeft <= 5
                            ? 'bg-orange-50 text-orange-700 border-orange-100 animate-pulse'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-100'
                        }`}>
                          {trip.seatsLeft} of {trip.totalSeats} seats
                        </span>
                      </div>
                    </div>

                    {/* Cost and Book Action */}
                    <div className="flex items-center justify-between md:flex-col md:items-end gap-3 pt-4 md:pt-0 border-t border-slate-100 md:border-none">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 uppercase block md:text-right">Land package</span>
                        <div className="text-xl font-bold text-slate-900">
                          ${trip.price} <span className="text-xs font-normal text-slate-500 font-sans">USD</span>
                        </div>
                      </div>

                      <button
                        id={`timeline-book-${trip.id}`}
                        onClick={() => onOpenBooking(trip.id)}
                        className="flex items-center space-x-1.5 rounded-full bg-blue-900 hover:bg-blue-850 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:scale-[1.03]"
                      >
                        <span>Book Now</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                </div>

                {/* Left offset for non-even elements on desktop */}
                {!isEven ? (
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5 }}
                    className="lg:col-span-5 lg:order-first text-right space-y-2.5 p-1 hidden lg:block"
                  >
                    <span className={`inline-block rounded-full border px-3 py-0.5 text-[9px] font-bold uppercase tracking-wider ${getTypeBadge(trip.type)}`}>
                      {trip.type}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">
                      {trip.title}
                    </h3>
                    <p className="text-xs text-slate-500 max-w-md ml-auto font-medium">
                      {trip.description}
                    </p>
                  </motion.div>
                ) : null}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
