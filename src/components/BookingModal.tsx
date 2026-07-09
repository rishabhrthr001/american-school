/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, ShieldCheck, Mail, Phone, ChevronRight, CheckCircle2, Ticket, Users, Landmark, Info } from 'lucide-react';
import { upcomingTrips } from '../data/travelData';
import { TimelineItem } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTripId?: string;
}

export default function BookingModal({ isOpen, onClose, selectedTripId }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [selectedTrip, setSelectedTrip] = useState<TimelineItem>(
    upcomingTrips.find(t => t.id === selectedTripId) || upcomingTrips[0]
  );
  
  // Form fields
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentAge, setStudentAge] = useState(15);
  const [consentChecked, setConsentChecked] = useState(false);
  const [insuranceChecked, setInsuranceChecked] = useState(true);

  // Errors state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Reservation details
  const [reservationCode, setReservationCode] = useState('');

  // Handle selected trip change
  React.useEffect(() => {
    if (selectedTripId) {
      const found = upcomingTrips.find(t => t.id === selectedTripId);
      if (found) {
        setSelectedTrip(found);
      }
    }
  }, [selectedTripId]);

  const validateStep1 = () => {
    return true; // Simple drop down, always valid
  };

  const validateStep2 = () => {
    const newErrors: { [key: string]: string } = {};
    if (!parentName.trim()) newErrors.parentName = 'Parent name is required';
    if (!parentEmail.trim() || !/\S+@\S+\.\S+/.test(parentEmail)) newErrors.parentEmail = 'Valid parent email is required';
    if (!parentPhone.trim()) newErrors.parentPhone = 'Parent phone is required';
    if (!studentName.trim()) newErrors.studentName = 'Student name is required';
    if (studentAge < 12 || studentAge > 18) newErrors.studentAge = 'Student must be between 12 and 18 years old';
    if (!consentChecked) newErrors.consent = 'You must acknowledge parent consent guidelines';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateStep1()) setStep(2);
    } else if (step === 2) {
      if (validateStep2()) setStep(3);
    }
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 3) {
      // Generate a realistic reservation code
      const randHex = Math.random().toString(36).substring(2, 8).toUpperCase();
      setReservationCode(`ASE-${selectedTrip.id.replace('trip-', '')}-${randHex}`);
      setStep(4);
    }
  };

  const calculateTotalPrice = () => {
    let base = selectedTrip.price;
    if (insuranceChecked) base += 250; // Premium safe travel insurance
    return base;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          id="booking-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          id="booking-modal-card"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl"
        >
          {/* Header Banner Background */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-blue-900" />

          {/* Close button */}
          <button
            id="close-booking-modal"
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close booking modal"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="p-6 md:p-8">
            {/* Step Indicators */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center space-x-1.5 md:space-x-3">
                {[1, 2, 3, 4].map((num) => (
                  <React.Fragment key={num}>
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold border ${
                        step === num
                          ? 'border-blue-900 bg-blue-50 text-blue-900 font-bold'
                          : step > num
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-400'
                      }`}
                    >
                      {step > num ? <CheckCircle2 className="h-4 w-4" /> : num}
                    </div>
                    {num < 4 && (
                      <div
                        className={`h-0.5 w-6 md:w-12 rounded-full ${
                          step > num ? 'bg-emerald-600' : 'bg-slate-200'
                        }`}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                {step === 4 ? 'Complete' : `Step ${step} of 3`}
              </span>
            </div>

            {/* Step 1: Select Expedition */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-5"
              >
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                    Select Your Next Adventure
                  </h3>
                  <p className="text-sm text-slate-500 mt-1 font-medium">
                    Choose one of our premium expeditions or seasonal summits.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      Upcoming School Expedition
                    </label>
                    <select
                      id="expedition-selector"
                      value={selectedTrip.id}
                      onChange={(e) => {
                        const trip = upcomingTrips.find(t => t.id === e.target.value);
                        if (trip) setSelectedTrip(trip);
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-blue-900 focus:bg-white focus:outline-none"
                    >
                      {upcomingTrips.map((trip) => (
                        <option key={trip.id} value={trip.id}>
                          {trip.title} ({trip.date}) — ${trip.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Summary card for the selected expedition */}
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-5 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="inline-block rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-900 uppercase tracking-wider mb-1">
                          {selectedTrip.type}
                        </span>
                        <h4 className="font-bold text-slate-900 text-lg">{selectedTrip.title}</h4>
                        <p className="text-xs text-slate-500 mt-1">{selectedTrip.description}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-slate-400">Starting at</span>
                        <div className="text-xl font-bold text-blue-900">${selectedTrip.price}</div>
                        <span className="text-[10px] text-slate-500 block font-mono">Land package</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-3 text-xs text-slate-500 font-medium">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-blue-900" />
                        <span>{selectedTrip.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-emerald-700" />
                        <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                          {selectedTrip.seatsLeft} of {selectedTrip.totalSeats} seats left!
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Safety commitment badge */}
                  <div className="flex items-start space-x-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
                    <ShieldCheck className="h-5 w-5 text-blue-900 flex-shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-blue-950">Absolute Safety Guarantee</h5>
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed font-medium">
                        Chaperone-to-student ratio is 1:6. Comprehensive medical evacuations are secured, and led by Wilderness certified experts.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    id="booking-step1-next"
                    onClick={handleNextStep}
                    className="flex items-center space-x-2 rounded-xl bg-blue-900 hover:bg-blue-850 px-6 py-2.5 text-sm font-bold text-white transition-all hover:scale-[1.02] shadow-sm"
                  >
                    <span>Student & Parent Details</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Student & Parent Profile */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                    Student & Parent Profile
                  </h3>
                  <p className="text-sm text-slate-500 mt-1 font-medium">
                    To maintain trip integrity, provide valid profiles.
                  </p>
                </div>

                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
                  {/* Parent Section */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-blue-900 uppercase tracking-widest flex items-center space-x-1.5 bg-blue-50/50 px-2.5 py-1 rounded inline-flex">
                      <Landmark className="h-3.5 w-3.5 text-blue-900" />
                      <span>Parent / Guardian Information</span>
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-600 font-semibold mb-1">Parent Full Name</label>
                        <div className="relative">
                          <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                          <input
                            type="text"
                            value={parentName}
                            onChange={(e) => setParentName(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2 text-sm text-slate-900 focus:border-blue-900 focus:bg-white focus:outline-none"
                            placeholder="John Doe"
                          />
                        </div>
                        {errors.parentName && <p className="text-[10px] text-red-600 font-semibold mt-1">{errors.parentName}</p>}
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-600 font-semibold mb-1">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                          <input
                            type="email"
                            value={parentEmail}
                            onChange={(e) => setParentEmail(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2 text-sm text-slate-900 focus:border-blue-900 focus:bg-white focus:outline-none"
                            placeholder="parent@example.com"
                          />
                        </div>
                        {errors.parentEmail && <p className="text-[10px] text-red-600 font-semibold mt-1">{errors.parentEmail}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-600 font-semibold mb-1">Primary Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <input
                          type="tel"
                          value={parentPhone}
                          onChange={(e) => setParentPhone(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2 text-sm text-slate-900 focus:border-blue-900 focus:bg-white focus:outline-none"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                      {errors.parentPhone && <p className="text-[10px] text-red-600 font-semibold mt-1">{errors.parentPhone}</p>}
                    </div>
                  </div>

                  {/* Student Section */}
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest flex items-center space-x-1.5 bg-emerald-50 px-2.5 py-1 rounded inline-flex">
                      <User className="h-3.5 w-3.5 text-emerald-700" />
                      <span>Student Passenger Information</span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2">
                        <label className="block text-[11px] text-slate-600 font-semibold mb-1">Student Full Name</label>
                        <input
                          type="text"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-900 focus:border-blue-900 focus:bg-white focus:outline-none"
                          placeholder="Sarah Doe"
                        />
                          {errors.studentName && <p className="text-[10px] text-red-600 font-semibold mt-1">{errors.studentName}</p>}
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-600 font-semibold mb-1">Student Age (12-18)</label>
                        <input
                          type="number"
                          value={studentAge}
                          onChange={(e) => setStudentAge(parseInt(e.target.value) || 12)}
                          min="12"
                          max="18"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-900 focus:border-blue-900 focus:bg-white focus:outline-none"
                        />
                        {errors.studentAge && <p className="text-[10px] text-red-600 font-semibold mt-1">{errors.studentAge}</p>}
                      </div>
                    </div>
                  </div>

                  {/* Consents & Insurances */}
                  <div className="pt-3 border-t border-slate-100 space-y-2.5">
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="consent-check"
                        checked={consentChecked}
                        onChange={(e) => setConsentChecked(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 bg-white text-blue-900 focus:ring-0"
                      />
                      <label htmlFor="consent-check" className="text-xs text-slate-500 cursor-pointer select-none leading-relaxed font-medium">
                        I authorize American School Expedition to verify student details and coordinate academic prerequisites with our high school/middle school.
                      </label>
                    </div>
                    {errors.consent && <p className="text-[10px] text-red-600 font-semibold">{errors.consent}</p>}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                  <button
                    onClick={handlePrevStep}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-950 transition-colors"
                  >
                    Back to Selection
                  </button>
                  <button
                    id="booking-step2-next"
                    onClick={handleNextStep}
                    className="flex items-center space-x-2 rounded-xl bg-blue-900 hover:bg-blue-850 px-6 py-2.5 text-sm font-bold text-white transition-all hover:scale-[1.02] shadow-sm"
                  >
                    <span>Review Price & Lock</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review and Lock Price */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                    Review & Lock Reservation
                  </h3>
                  <p className="text-sm text-slate-500 mt-1 font-medium">
                    Your seat is temporarily locked for 15 minutes. Review summary and proceed.
                  </p>
                </div>

                <form onSubmit={handleBookSubmit} className="space-y-4">
                  {/* Summary grid */}
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-5 space-y-4">
                    <div className="flex justify-between border-b border-slate-200/60 pb-3">
                      <div>
                        <span className="text-xs font-mono text-slate-400 uppercase">Selected Tour</span>
                        <h4 className="font-bold text-slate-900 text-base">{selectedTrip.title}</h4>
                        <p className="text-xs text-slate-500">{selectedTrip.date} ({selectedTrip.duration})</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono text-slate-400 uppercase">Per Student</span>
                        <div className="font-bold text-slate-900 text-lg">${selectedTrip.price}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 uppercase block">Parent Contact</span>
                        <span className="font-bold text-slate-800 block">{parentName}</span>
                        <span className="text-slate-500 font-medium">{parentEmail}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 uppercase block">Student Passenger</span>
                        <span className="font-bold text-slate-800 block">{studentName}</span>
                        <span className="text-slate-500 font-medium">Age: {studentAge} years old</span>
                      </div>
                    </div>

                    {/* Insurance Toggle Option */}
                    <div className="flex items-center justify-between rounded-xl bg-white border border-slate-100 p-3 mt-2 shadow-sm">
                      <div className="flex items-start space-x-2.5">
                        <input
                          type="checkbox"
                          id="insurance-toggle"
                          checked={insuranceChecked}
                          onChange={(e) => setInsuranceChecked(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 bg-white text-blue-900 focus:ring-0"
                        />
                        <div>
                          <label htmlFor="insurance-toggle" className="text-xs font-bold text-slate-900 cursor-pointer select-none">
                            ASE Safety & Premium Guard Upgrades (+$250)
                          </label>
                          <p className="text-[10px] text-slate-500 mt-0.5">
                            Includes fully comprehensive Cancel-For-Any-Reason and 100% medical liability security.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Pricing summary calculation */}
                    <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <span className="text-sm font-bold text-slate-700">Total Booking Price:</span>
                        <div className="group relative">
                          <Info className="h-3.5 w-3.5 text-slate-400 cursor-pointer" />
                          <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded-xl bg-slate-900 p-2 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100 shadow-xl border border-slate-800">
                            Covers land transport, 3 meals/day, accommodations, guides and admissions. Flights separate.
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-extrabold text-[#065F46]">${calculateTotalPrice()}</div>
                        <span className="text-[10px] text-slate-400 block">or 6 installments of ${(calculateTotalPrice() / 6).toFixed(0)}/mo</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-950 transition-colors"
                    >
                      Edit Profiles
                    </button>
                    <button
                      id="confirm-booking-btn"
                      type="submit"
                      className="flex items-center space-x-2 rounded-xl bg-[#065F46] hover:bg-[#047857] px-6 py-2.5 text-sm font-bold text-white transition-all hover:scale-[1.02] shadow-sm"
                    >
                      <Ticket className="h-4.5 w-4.5" />
                      <span>Lock Seat & Generate Reservation</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 4: Success Screen */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-5"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200">
                  <CheckCircle2 className="h-10 w-10 text-emerald-700" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                    Congratulations! Seat Locked.
                  </h3>
                  <p className="text-sm text-slate-500 max-w-md mx-auto font-medium">
                    We have reserved a temporary seat for <span className="font-bold text-[#065F46]">{studentName}</span> on the <span className="font-bold text-slate-950">{selectedTrip.title}</span>.
                  </p>
                </div>

                {/* Reservation code card */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 max-w-sm mx-auto space-y-3">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase block tracking-wider">Your Official Reservation Code</span>
                    <span className="text-xl font-mono font-bold text-blue-950 bg-blue-50 border border-blue-100 rounded-xl px-3 py-1.5 block tracking-widest mt-1">
                      {reservationCode}
                    </span>
                  </div>

                  <div className="text-left text-xs space-y-2 text-slate-600 font-medium border-t border-slate-100 pt-3">
                    <p className="flex items-start space-x-2">
                      <span className="text-emerald-700 font-bold">✓</span>
                      <span>A welcome booklet and packing checklist was sent to <span className="text-slate-950 font-bold">{parentEmail}</span>.</span>
                    </p>
                    <p className="flex items-start space-x-2">
                      <span className="text-emerald-700 font-bold">✓</span>
                      <span>An ASE Expedition Coordinator will call you at <span className="text-slate-950 font-bold">{parentPhone}</span> within 24 hours.</span>
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="success-close-btn"
                    onClick={onClose}
                    className="w-full max-w-xs rounded-xl bg-slate-100 hover:bg-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors"
                  >
                    Return to Homepage
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
