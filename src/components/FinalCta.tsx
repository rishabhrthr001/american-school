/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Calendar, ChevronRight, X, Send } from 'lucide-react';

interface FinalCtaProps {
  onOpenBooking: () => void;
}

export default function FinalCta({ onOpenBooking }: FinalCtaProps) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'advisor'; text: string }>>([
    { sender: 'advisor', text: 'Hello! I am Mark, an ASE Expedition Advisor. Are you considering a trip for middle or high school?' }
  ]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = chatMessage;
    setChatHistory(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatMessage('');

    // Simulate realistic response
    setTimeout(() => {
      setChatHistory(prev => [
        ...prev,
        { sender: 'advisor', text: 'Thank you! Most parent advisors are currently coordinating spring logs. I have queued your profile—our Washington DC headquarters will call you at your profile phone. What is your child\'s age?' }
      ]);
    }, 1200);
  };

  return (
    <section className="relative py-24 md:py-32 bg-slate-50 overflow-hidden flex items-center justify-center text-center">
      
      {/* Background Image with epic vignette overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1920"
          alt="Majestic Alpine Mountains background"
          className="h-full w-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-50/80 to-slate-50" />
        {/* Sky-blue ambient light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-sky-100/20 blur-[150px] pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Main Banner Heading */}
        <div className="space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[11px] font-mono tracking-[0.2em] text-blue-600 uppercase font-bold bg-blue-50 px-3 py-1 rounded-full inline-block"
          >
            Seize the Opportunity
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-none"
          >
            Your Next Adventure Starts Here.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed font-medium"
          >
            Secure a temporary locked-in land package rate, download our student packing curriculum, and arrange school credits today.
          </motion.p>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <button
            id="final-cta-reserve"
            onClick={onOpenBooking}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 rounded-full bg-blue-900 hover:bg-blue-850 px-8 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:scale-105"
          >
            <Calendar className="h-4.5 w-4.5" />
            <span>Reserve Your Seat</span>
          </button>

          <button
            id="final-cta-whatsapp"
            onClick={() => setIsChatOpen(true)}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 rounded-full border border-blue-900 bg-white hover:bg-blue-50 px-8 py-4 text-xs font-bold uppercase tracking-wider text-blue-900 shadow-sm transition-colors"
          >
            <MessageSquare className="h-4.5 w-4.5 text-emerald-600 fill-current" />
            <span>Chat on WhatsApp</span>
          </button>
        </motion.div>

        {/* Security / Quality statement */}
        <p className="text-[10px] text-slate-400 font-mono tracking-wide">
          Chaperone Ratio: 1:6 • Washington DC Parent Support Helpline: (202) 555-0182
        </p>
      </div>

      {/* Floating Mock WhatsApp Panel */}
      <AnimatePresence>
        {isChatOpen && (
          <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm p-4 md:p-0">
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-2xl flex flex-col h-[400px]"
            >
              {/* Chat Header */}
              <div className="bg-emerald-50 border-b border-emerald-100 p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-sm">
                      M
                    </div>
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border border-white" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-emerald-950">Mark Reynolds</h4>
                    <span className="text-[9px] text-emerald-700 font-mono">ASE Advisor • Online</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsChatOpen(false)}
                  className="rounded-full p-1 hover:bg-emerald-100 text-slate-500 hover:text-slate-950"
                  aria-label="Close chat"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Chat Area Messages */}
              <div className="flex-grow overflow-y-auto p-4 space-y-3.5 bg-slate-50/50 custom-scrollbar">
                {chatHistory.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-xl px-3.5 py-2 text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-blue-900 text-white rounded-tr-none text-right font-medium'
                          : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none text-left shadow-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Send Bar */}
              <form onSubmit={handleSendChat} className="p-3 border-t border-slate-100 bg-white flex items-center space-x-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Type a message to Mark..."
                  className="flex-grow rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
