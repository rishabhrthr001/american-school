/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Compass, GraduationCap, Award, Globe, PhoneCall, Home, Briefcase } from 'lucide-react';
import { whyChooseUs } from '../data/travelData';

export default function WhyChooseUs() {
  
  // Icon selector helper
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield': return Shield;
      case 'Compass': return Compass;
      case 'GraduationCap': return GraduationCap;
      case 'Award': return Award;
      case 'Globe': return Globe;
      case 'PhoneCall': return PhoneCall;
      case 'Home': return Home;
      case 'Briefcase': return Briefcase;
      default: return Compass;
    }
  };

  return (
    <section id="why-choose-us" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      {/* Background graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-100/30 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#065F46] uppercase bg-[#ECFDF5] px-3 py-1 rounded-full font-bold inline-block">
            Accredited Security & Pedagogy
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Why Academic Institutions & Parents Choose Us
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            From emergency safety response desks to accredited curricula, we ensure parent comfort while facilitating lifetime teenage growth.
          </p>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Beautiful Sticky Portrait */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
                alt="Teenage students camping and laughing together"
                className="h-full w-full object-cover aspect-[4/5] object-center transition-transform duration-75 hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
              
              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-slate-200 bg-white/95 p-5 backdrop-blur-md shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-900">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Fully Insured Operations
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed font-medium">
                      We secure a $10M comprehensive liability binder for all trips.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 8 Feature Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {whyChooseUs.map((feature, i) => {
              const Icon = getIcon(feature.iconName);
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group relative rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:border-slate-200 hover:shadow-md"
                >
                  <div className="flex flex-col space-y-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-900 transition-transform group-hover:rotate-6">
                      <Icon className="h-5 w-5 text-blue-900" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm tracking-tight group-hover:text-blue-900 transition-colors">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-medium">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
