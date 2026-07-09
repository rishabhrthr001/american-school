/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, Instagram, MessageCircle, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-slate-50 border-t border-slate-100 pt-16 pb-12 relative overflow-hidden">
      {/* Decorative background grid vector lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-200">
          
          {/* Brand/Bio block */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-900 text-white shadow-sm">
                <Compass className="h-4.5 w-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-black tracking-[0.2em] text-blue-900 uppercase leading-none">
                  American School
                </span>
                <span className="text-xs font-black tracking-wide text-slate-950 leading-none mt-0.5 uppercase">
                  Expedition
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500 max-w-sm leading-relaxed font-medium">
              American School Expedition is the premier coordinator of world-class educational and adventure programs for middle and high school students. Established in 2007.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3.5 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-blue-900 shadow-sm transition-colors"
                aria-label="Instagram Page"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-emerald-600 shadow-sm transition-colors"
                aria-label="WhatsApp Chat Link"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="mailto:contact@americanschoolexpedition.com"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-blue-900 shadow-sm transition-colors"
                aria-label="Email Link"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-900">
              Expedition Portals
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 font-semibold">
              <li>
                <a href="#destinations" className="hover:text-blue-900 transition-colors flex items-center space-x-1">
                  <span>Explore Destinations</span>
                </a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-blue-900 transition-colors flex items-center space-x-1">
                  <span>Departure Schedule</span>
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-blue-900 transition-colors flex items-center space-x-1">
                  <span>Student Vlogs & Gallery</span>
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-blue-900 transition-colors flex items-center space-x-1">
                  <span>Safety & Chaperones</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3.5">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded inline-block">
              Headquarters DC
            </h4>
            <ul className="space-y-3 text-xs text-slate-500 font-medium">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                <span>
                  1750 Pennsylvania Avenue NW, Suite 1200<br />
                  Washington, DC 20006, USA
                </span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-emerald-700 flex-shrink-0" />
                <span>+1 (202) 555-0182 (24/7 Desk)</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-emerald-700 flex-shrink-0" />
                <span>admissions@americanschoolexpedition.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright and Legal Licensing details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center sm:justify-between text-[10px] text-slate-400 font-mono tracking-wide gap-4">
          <p>© {currentYear} American School Expedition Inc. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#terms" className="hover:text-slate-600 transition-colors">Safety Code</a>
            <span>•</span>
            <a href="#privacy" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#licensing" className="hover:text-slate-600 transition-colors">Seller of Travel ID #849302</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
