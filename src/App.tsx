/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import Destinations from './components/Destinations';
import WhyChooseUs from './components/WhyChooseUs';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import Faq from './components/Faq';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTripId, setSelectedTripId] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState('home');

  // Trigger Booking modal with optional preselected trip
  const handleOpenBooking = (tripId?: string) => {
    setSelectedTripId(tripId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedTripId(undefined);
  };

  // Scroll to Destinations list
  const handleExploreTrips = () => {
    const el = document.getElementById('destinations');
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Detect active section on scroll to update the Navbar highlights
  useEffect(() => {
    const sections = ['home', 'destinations', 'timeline', 'gallery', 'why-choose-us', 'faq', 'footer'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="main-app-container" className="min-h-screen bg-slate-950 text-white selection:bg-sky-400 selection:text-slate-950 font-sans antialiased overflow-x-hidden">
      {/* Premium Header */}
      <Navbar onOpenBooking={() => handleOpenBooking()} activeSection={activeSection} />

      {/* Main Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero onOpenBooking={handleOpenBooking} onExploreTrips={handleExploreTrips} />

        {/* Credentials / Stats Section */}
        <StatsSection />

        {/* Featured Destinations with Curricular Popups */}
        <Destinations onOpenBooking={handleOpenBooking} />

        {/* Why Choose Us Split layout */}
        <WhyChooseUs />

        {/* Departures Schedule timeline */}
        <Timeline onOpenBooking={handleOpenBooking} />

        {/* Dynamic masonry Pinterest Gallery with lightbox */}
        <Gallery />

        {/* Luxury Testimonials panel */}
        <Testimonials />

        {/* Four step Journey Process */}
        <Process />

        {/* Categorized FAQs Accordion */}
        <Faq />

        {/* Final call-to-action & live help advisor */}
        <FinalCta onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* Luxury Footer details */}
      <Footer />

      {/* Responsive step-by-step Booking engine */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        selectedTripId={selectedTripId}
      />
    </div>
  );
}
