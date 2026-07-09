/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare } from 'lucide-react';
import { testimonials } from '../data/travelData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-sky-100/10 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#065F46] uppercase bg-[#ECFDF5] px-3 py-1 rounded-full font-bold inline-flex items-center space-x-1.5">
            <MessageSquare className="h-3.5 w-3.5 text-[#065F46]" />
            <span>Alumni Parent Feedback</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Loved by Parents. Cherished by Teenagers.
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            Discover how our focus on safety, rigorous organization, and scholastic depth helped parents breathe easy while their kids thrived abroad.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => {
            return (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-slate-100 bg-slate-50/50 p-6 md:p-8 transition-all hover:border-slate-200"
              >
                {/* Decorative gold star ratings */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-1 text-amber-400">
                    {Array.from({ length: test.stars }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current text-amber-400" />
                    ))}
                  </div>

                  {/* Feedback quote */}
                  <blockquote className="text-sm text-slate-700 font-medium italic leading-relaxed">
                    "{test.content}"
                  </blockquote>
                </div>

                {/* Parent Avatar & Info */}
                <div className="flex items-center space-x-3.5 border-t border-slate-100 pt-5 mt-6">
                  <img
                    src={test.avatar}
                    alt={test.author}
                    className="h-11 w-11 rounded-full object-cover border border-slate-200 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <cite className="not-italic font-bold text-slate-900 text-xs block">
                      {test.author}
                    </cite>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {test.relation}
                    </span>
                    <span className="inline-block rounded-md bg-white text-blue-900 font-mono text-[9px] px-2 py-0.5 mt-1.5 border border-slate-100 shadow-sm">
                      Trip: {test.trip}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
