/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { faqList } from '../data/travelData';

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [activeTab, setActiveTab] = useState<'all' | 'safety' | 'trips' | 'booking'>('all');

  const filteredFaq = activeTab === 'all'
    ? faqList
    : faqList.filter(faq => faq.category === activeTab);

  return (
    <section id="faq" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/3 left-1/3 h-80 w-80 rounded-full bg-blue-100/10 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-[11px] font-mono tracking-[0.2em] text-blue-600 uppercase font-bold bg-blue-50 px-3 py-1 rounded-full inline-flex items-center space-x-1.5">
            <HelpCircle className="h-3.5 w-3.5 text-blue-600" />
            <span>Parent Portal FAQ</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-500">
            Everything you need to know about safety protocols, tuition installments, and group flight bookings.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex justify-center items-center gap-1.5 mb-10 overflow-x-auto pb-3 md:pb-0 font-mono text-[10px] uppercase font-bold tracking-wider -mx-4 px-4 md:mx-0">
          {(['all', 'safety', 'trips', 'booking'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                // open the first item in the filtered list automatically
                const filtered = tab === 'all' ? faqList : faqList.filter(f => f.category === tab);
                if (filtered.length > 0) setOpenId(filtered[0].id);
              }}
              className={`rounded-lg px-4 py-1.5 transition-all border ${
                activeTab === tab
                  ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              {tab === 'all' ? 'All Questions' : `${tab} protocols`}
            </button>
          ))}
        </div>

        {/* Accordion Stack */}
        <div className="space-y-4">
          {filteredFaq.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-3xl border border-slate-100 bg-slate-50/50 overflow-hidden transition-all hover:border-slate-200"
              >
                {/* Header Toggle Click bar */}
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between p-5 md:p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <h4 className="text-sm md:text-base font-bold text-slate-900 tracking-tight pr-6">
                    {faq.question}
                  </h4>
                  <div className={`flex-shrink-0 flex h-7 w-7 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 shadow-sm transition-transform ${isOpen ? 'rotate-180 text-blue-900 border-blue-900/10 bg-blue-50' : ''}`}>
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </div>
                </button>

                {/* Animated Dropdown Height */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4 font-medium">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
