/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, FileText, Compass, Sparkles, HelpCircle } from 'lucide-react';
import { journeySteps } from '../data/travelData';

export default function Process() {
  const [activeStep, setActiveStep] = useState<number>(1);

  // Helper mapping IDs to Icon Vectors
  const getStepIcon = (id: number) => {
    switch (id) {
      case 1: return Map;
      case 2: return FileText;
      case 3: return Compass;
      case 4: return Sparkles;
      default: return Map;
    }
  };

  return (
    <section id="process" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 h-80 w-80 rounded-full bg-emerald-100/10 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] font-mono tracking-[0.2em] text-blue-600 uppercase font-bold bg-blue-50 px-3 py-1 rounded-full inline-block">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            The Journey Process
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            A seamless four-step blueprint that guides parents and students from initial curiosity to lifelong academic confidence.
          </p>
        </div>

        {/* Steps Grid connected with lines */}
        <div className="relative">
          {/* Connecting line on desktop */}
          <div className="absolute top-12 left-6 right-6 h-[2px] bg-slate-200 hidden lg:block z-0" />

          {/* Active connecting highlight */}
          <div
            className="absolute top-12 left-6 h-[2px] bg-gradient-to-r from-blue-600 to-blue-900 hidden lg:block z-0 transition-all duration-500"
            style={{ width: `${((activeStep - 1) / 3) * 94}%` }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
            {journeySteps.map((step) => {
              const Icon = getStepIcon(step.id);
              const isActive = activeStep === step.id;
              
              return (
                <motion.div
                  key={step.id}
                  className="flex flex-col items-center text-center cursor-pointer group"
                  onClick={() => setActiveStep(step.id)}
                  whileHover={{ y: -5 }}
                >
                  {/* Step icon circle */}
                  <div className="relative">
                    {/* Ring glow for active state */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          layoutId="processRing"
                          className="absolute -inset-2 rounded-full border border-blue-900/20 bg-blue-50/50"
                          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        />
                      )}
                    </AnimatePresence>

                    <div
                      className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 transition-all ${
                        isActive
                          ? 'bg-white border-blue-900 text-blue-900 shadow-md shadow-blue-500/5'
                          : 'bg-white border-slate-200 text-slate-400 group-hover:border-slate-300 group-hover:text-slate-600'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                      <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white border border-slate-200 text-[10px] font-bold font-mono text-slate-500 shadow-sm">
                        0{step.id}
                      </span>
                    </div>
                  </div>

                  {/* Title and brief description */}
                  <div className="mt-6 space-y-2">
                    <h4 className={`text-base font-bold transition-colors ${isActive ? 'text-slate-900' : 'text-slate-600 group-hover:text-slate-900'}`}>
                      {step.title}
                    </h4>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed font-medium">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Detailed active explanation panel */}
        <div className="mt-12 rounded-3xl border border-slate-100 bg-white p-6 md:p-8 shadow-sm max-w-3xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-widest text-blue-600 uppercase block">
              Step {activeStep} Detail Guidelines
            </span>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {journeySteps[activeStep - 1].detail}
            </p>
          </div>
          
          <div className="flex-shrink-0 flex items-center space-x-2 rounded-xl bg-blue-50 border border-blue-100 p-3 text-blue-900 text-xs font-mono max-w-[240px]">
            <HelpCircle className="h-5 w-5 flex-shrink-0" />
            <span>Need personalized boarding help? Chaperones are on standby.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
