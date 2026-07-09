/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, Users, Globe2, HeartHandshake } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      id: 'stat-students',
      value: '8,000+',
      label: 'Students Traveled',
      desc: 'Unlocking life-changing growth since 2007.',
      icon: Users,
      color: 'text-blue-900',
      bg: 'bg-blue-50',
      borderColor: 'border-l-2 border-blue-900'
    },
    {
      id: 'stat-countries',
      value: '18+',
      label: 'Countries Explored',
      desc: 'From Japan’s shrines to Switzerland’s peaks.',
      icon: Globe2,
      color: 'text-blue-900',
      bg: 'bg-blue-50',
      borderColor: 'border-l-2 border-slate-200'
    },
    {
      id: 'stat-years',
      value: '19',
      label: 'Years of Experience',
      desc: 'Formulating elite educational pathways.',
      icon: Award,
      color: 'text-blue-900',
      bg: 'bg-blue-50',
      borderColor: 'border-l-2 border-slate-200'
    },
    {
      id: 'stat-recommend',
      value: '95%',
      label: 'Parents Recommend Us',
      desc: 'Independent post-trip audits and reviews.',
      icon: HeartHandshake,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      borderColor: 'border-l-2 border-emerald-600'
    }
  ];

  return (
    <section id="stats" className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Container holding the stats grid with luxury styling */}
      <div className="rounded-3xl border border-slate-100 bg-white/80 p-8 md:p-10 backdrop-blur-xl shadow-xl">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[11px] font-mono tracking-widest text-[#065F46] bg-[#ECFDF5] px-3 py-1 rounded-full uppercase font-bold">
            Gold Standard Credentials
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Trusted by Thousands of Students Since 2007
          </h2>
          <p className="text-xs text-slate-500">
            We operate with accredited educational institutions, veteran wilderness first-aid directors, and deep regional scholars.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative group ${stat.borderColor} pl-5 py-2 transition-all`}
              >
                <div className="flex items-center space-x-3.5">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg} ${stat.color} flex-shrink-0`}>
                    <IconComponent className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {stat.label}
                    </span>
                    <div className={`text-2xl md:text-3xl font-bold ${stat.color} tracking-tight mt-0.5`}>
                      {stat.value}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-500 mt-2.5 leading-relaxed font-medium">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
