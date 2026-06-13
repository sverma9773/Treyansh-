/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle, Clock, Send, Landmark, HelpCircle, ShieldAlert } from "lucide-react";

export default function ContactView() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    projectType: "Residential Villa Build",
    plotSize: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [trackingId, setTrackingId] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.phone) {
      alert("Please enter all required coordinates.");
      return;
    }

    setLoading(true);
    // Simulate real communication response
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTrackingId("TCI-" + Math.floor(100000 + Math.random() * 900000));
    }, 1200);
  };

  return (
    <div id="contact-view" className="bg-[#f8f9ff] text-[#121c28]">
      
      {/* 1. Page Header Block */}
      <section id="contact-header" className="py-20 bg-[#f8f9ff] border-b border-[#b89047]/10 px-4 sm:px-8 lg:px-16 text-left max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#b89047] uppercase block font-sans">
            CONNECT WITH US
          </span>
          <h1 className="text-4xl sm:text-5xl font-light text-[#0c1d2e] tracking-tight leading-tight font-display">
            Start Your Journey
          </h1>
          <p className="text-sm text-[#5a5f64] max-w-2xl leading-relaxed font-sans font-light">
            Ready to establish structural clarity and premium interior design for your lifestyle space? Speak to our experts for a personalized construction or interior evaluation.
          </p>
        </div>
      </section>

      {/* 2. Form & Contacts Coordinates Grid */}
      <section id="contact-grid-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact details */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <span className="text-[10px] font-semibold text-[#b89047] tracking-widest uppercase font-sans block mb-3">
                DIRECT ADVISOR ACCESS
              </span>
              <h2 className="text-2xl sm:text-3xl font-light text-[#0c1d2e] leading-tight font-display">
                Corporate Office
              </h2>
              <p className="text-xs text-[#5a5f64] mt-3 font-sans leading-relaxed font-light">
                Connect directly with Treyansh Construction & Interior's executive partners. Visit our design floor to discuss specifications and budget outlines.
              </p>
            </div>

            <div className="space-y-6">
              
              <div id="contact-card-hq" className="p-6 bg-white border border-[#b89047]/15 rounded-lg flex gap-4">
                <MapPin className="h-5 w-5 text-[#b89047] flex-shrink-0 mt-1" />
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-[#0c1d2e] uppercase font-sans">Office Location</h4>
                  <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">
                    Vrindavan Yojana, <br />
                    Lucknow, Uttar Pradesh
                  </p>
                  <p className="text-[10px] text-[#b89047] font-sans uppercase">Headquarters</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-white border border-[#b89047]/15 rounded-lg flex items-center gap-3">
                  <Phone className="h-4.5 w-4.5 text-[#b89047] flex-shrink-0" />
                  <div>
                    <span className="block text-[9px] uppercase font-semibold text-[#5a5f64]">Phone Access</span>
                    <a href="tel:+918853920088" className="text-xs font-semibold text-[#0c1d2e] hover:text-[#b89047] transition-colors font-sans font-medium">
                      +91 8853920088
                    </a>
                  </div>
                </div>

                <div className="p-5 bg-white border border-[#b89047]/15 rounded-lg flex items-center gap-3">
                  <Mail className="h-4.5 w-4.5 text-[#b89047] flex-shrink-0" />
                  <div>
                    <span className="block text-[9px] uppercase font-semibold text-[#5a5f64]">Email Inbox</span>
                    <a href="mailto:info@treyanshconstruction.com" className="text-[11px] font-semibold text-[#0c1d2e] hover:text-[#b89047] transition-colors break-all block font-sans font-medium">
                      info@treyanshconstruction.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Extra email list box if requested */}
              <div className="p-4 bg-[#b89047]/5 border-l-2 border-[#b89047] text-xs text-[#5a5f64] py-3 rounded-lg flex flex-col gap-1">
                <span className="text-[10px] uppercase font-semibold text-[#0c1d2e] block">Alternative Support Email</span>
                <a href="mailto:treyanshgroup@gmail.com" className="text-xs font-medium text-[#0c1d2e] hover:underline">
                  treyanshgroup@gmail.com
                </a>
              </div>

            </div>

            <div className="bg-[#b89047]/5 p-6 rounded-lg border border-[#b89047]/15 space-y-3">
              <div className="flex items-center gap-2 text-[#0c1d2e]">
                <Clock className="h-4.5 w-4.5 text-[#b89047]" />
                <span className="text-xs font-semibold uppercase tracking-wider font-sans">Our Operational Hours</span>
              </div>
              <div className="text-xs text-[#5a5f64] leading-normal font-sans space-y-1 font-light">
                <p><span className="font-semibold text-[#0c1d2e]">Monday to Saturday:</span> 10:00 AM to 7:00 PM</p>
                <p><span className="font-semibold text-[#0c1d2e]">Sunday:</span> Closed</p>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Request Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-lg border border-[#b89047]/15">
            
            {submitted ? (
              <div id="contact-success-panel" className="text-center py-12 space-y-6">
                <div className="mx-auto bg-[#eef4ff] text-[#00030c] border border-[#c5c6cd] p-5 rounded-md w-fit animate-pulse">
                  <CheckCircle className="h-8 w-8 stroke-[2]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-[#00030c] uppercase">Consultation Despatched</h3>
                  <p className="text-xs text-[#5a5f64] max-w-sm mx-auto font-sans leading-relaxed">
                    Thank you {formData.firstName}. Your spatial and budget parameters have been successfully registered into Treyansh core estimation logs.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg border border-[#c5c6cd] max-w-md mx-auto space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#5a5f64] uppercase tracking-widest font-mono">TRACKING TICKET:</span>
                    <span className="font-semibold text-[#00030c] font-mono text-sm">{trackingId}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-[#c5c6cd]/55 pt-2">
                    <span className="text-[#5a5f64] uppercase tracking-widest font-mono">ESTIMATION RESPONSE:</span>
                    <span className="font-semibold text-[#00030c] font-sans">Within 24 Hours</span>
                  </div>
                </div>

                <p className="text-[11px] text-[#5a5f64] font-sans max-w-xs mx-auto">
                  An Archistruct principal designer will call you on <span className="font-bold">{formData.phone}</span> or email you at <span className="font-bold">{formData.email}</span>.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-[#00030c] hover:bg-[#101d33] border border-[#c5c6cd]/25 text-white text-xs font-semibold tracking-widest uppercase py-3.5 px-6 rounded-md transition-colors cursor-pointer"
                >
                  Submit Another Query
                </button>
              </div>
            ) : (
              <form id="contact-dispatch-form" onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-[#00030c] uppercase tracking-wide">Request Site Evaluation</h3>
                  <p className="text-xs text-[#5a5f64] mt-1 font-sans">
                    Submit your details and physical parameters to receive custom BOQ drafts free.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label htmlFor="firstName" className="text-xs font-semibold text-[#00030c] block uppercase">First Name *</label>
                    <input
                      id="firstName"
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="e.g. Treyansh"
                      className="w-full text-xs p-3.5 border border-[#c5c6cd] rounded-md focus:outline-none focus:border-[#00030c] bg-white transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="lastName" className="text-xs font-semibold text-[#00030c] block uppercase">Last Name</label>
                    <input
                      id="lastName"
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="e.g. Kumar"
                      className="w-full text-xs p-3.5 border border-[#c5c6cd] rounded-md focus:outline-none focus:border-[#00030c] bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-[#00030c] block uppercase">Email Coordinate *</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. trey@domain.com"
                      className="w-full text-xs p-3.5 border border-[#c5c6cd] rounded-md focus:outline-none focus:border-[#00030c] bg-white transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-semibold text-[#00030c] block uppercase">Mobile No *</label>
                    <input
                      id="phone"
                      type="text"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98124 56789"
                      className="w-full text-xs p-3.5 border border-[#c5c6cd] rounded-md focus:outline-none focus:border-[#00030c] bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label htmlFor="projectType" className="text-xs font-semibold text-[#00030c] block uppercase">Interested Service</label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full text-xs p-3.5 border border-[#b89047]/15 rounded-md bg-white focus:outline-none focus:border-[#b89047] cursor-pointer"
                    >
                      <option value="Construction Services">Construction Services</option>
                      <option value="Interior Design & Execution">Interior Design & Execution</option>
                      <option value="Architectural Services">Architectural Services</option>
                      <option value="Project Management">Project Management</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="plotSize" className="text-xs font-semibold text-[#0c1d2e] block uppercase">Tentative Plot Size (Sq. Ft.)</label>
                    <input
                      id="plotSize"
                      type="text"
                      name="plotSize"
                      value={formData.plotSize}
                      onChange={handleChange}
                      placeholder="e.g. 2000 sqft"
                      className="w-full text-xs p-3.5 border border-[#b89047]/15 rounded-md focus:outline-none focus:border-[#b89047] bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-[#0c1d2e] block uppercase">Describe Your Vision *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your design plans, material expectations, or timeline goals..."
                    className="w-full text-xs p-3.5 border border-[#b89047]/15 rounded-md focus:outline-none focus:border-[#b89047] bg-white transition-colors resize-none"
                  />
                </div>

                <div className="flex items-start gap-2 text-[10px] text-[#5a5f64] font-sans border-t border-[#b89047]/15 pt-4">
                  <Clock className="h-4 w-4 text-[#b89047] mt-0.5 flex-shrink-0" />
                  <span className="font-light">
                    Your details are protected under standard non-disclosure protocols and used strictly by Treyansh Construction & Interior to prepare estimation metrics.
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#0c1d2e] hover:bg-[#b89047] text-white text-xs font-semibold tracking-widest uppercase py-4 px-6 rounded-md transition-all cursor-pointer flex items-center justify-center gap-2 border border-[#b89047]/20"
                >
                  {loading ? (
                    <span className="font-semibold tracking-widest uppercase font-sans">REGISTERING REQUEST...</span>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5 text-white" />
                      <span>Submit Details to Estimation Desk</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>
      </section>

      {/* 3. Blueprint Simulated GIS Map Placeholder */}
      <section id="map-simulation-section" className="bg-white py-4 border-t border-[#b89047]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 pb-12">
          <div className="border border-[#b89047]/15 rounded-lg overflow-hidden h-96 relative bg-[#0c1d2e] text-white flex flex-col justify-center items-center">
            
            {/* Architectural schematic grid layer */}
            <div className="absolute inset-0 bg-grid-white/[0.04] bg-[size:30px_30px] z-0 pointer-events-none" />
            
            {/* Coordinate circles */}
            <div className="absolute top-[25%] left-[45%] w-48 h-48 rounded-full border border-white/5 z-0" />
            <div className="absolute top-[35%] left-[35%] w-96 h-96 rounded-full border border-white/5 z-0" />

            {/* Central Pin */}
            <div className="absolute top-[45%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              <div className="relative">
                <div className="relative bg-[#0c1d2e] text-white p-3 rounded-md border border-[#b89047]/30">
                  <MapPin className="h-5 w-5 text-[#b89047]" />
                </div>
              </div>
              <div className="bg-[#0c1d2e] border border-[#b89047]/30 px-4 py-2.5 rounded-md text-center mt-3 max-w-xs">
                <span className="block text-xs font-semibold tracking-widest uppercase text-white font-sans">TREYANSH OFFICE</span>
                <span className="block text-[10px] text-gray-300 font-sans mt-0.5 whitespace-nowrap">Vrindavan Yojana, Lucknow, UP, India</span>
              </div>
            </div>

            <div className="absolute bottom-6 right-6 bg-[#0c1d2e] border border-[#b89047]/20 p-4 rounded-md text-xs font-mono z-10 text-left">
              <span className="block font-semibold text-[#b89047] uppercase">MAP LOCATION TARGET</span>
              <span className="block text-gray-400 text-[10px] mt-1">lat: 26.8467&deg; N | lon: 80.9462&deg; E</span>
              <span className="block text-gray-400 text-[10px]">District: Lucknow (UP)</span>
            </div>

            <span className="absolute top-6 left-6 text-xs text-gray-400 tracking-widest font-sans select-none">
              [ TREYANSH SITE RADAR OVERLAY ]
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}
