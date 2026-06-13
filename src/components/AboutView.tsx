/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ActiveTab } from "../types";
import { Building2, Hammer, Ruler, HardHat, FileText } from "lucide-react";

interface AboutViewProps {
  onNavigate: (tab: ActiveTab) => void;
  onOpenQuote: () => void;
}

export default function AboutView({ onNavigate, onOpenQuote }: AboutViewProps) {
  return (
    <div id="about-view" className="bg-[#f8f9ff] text-[#121c28]">
      
      {/* 1. Header Banner precisely matching the typography of layout */}
      <section id="about-header-section" className="py-20 bg-[#f8f9ff] border-b border-[#b89047]/10 px-4 sm:px-8 lg:px-16 text-left max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#b89047] uppercase block font-sans">ABOUT US</span>
          <h1 className="text-4xl sm:text-5xl font-light text-[#0c1d2e] tracking-tight leading-tight font-display">
            Who We Are
          </h1>
          <p className="text-sm sm:text-base text-[#5a5f64] max-w-2xl leading-relaxed font-sans font-light">
            Treyansh Construction & Interior is a trusted construction and interior design company dedicated to creating beautiful, functional, and durable spaces.
          </p>
        </div>
      </section>

      {/* 2. "Who We Are" Section */}
      <section id="who-we-are" className="py-16 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <span className="h-0.5 w-10 bg-[#b89047]" />
              <span className="text-[11px] font-semibold tracking-widest text-[#b89047] uppercase font-sans">TAILORED SOLUTIONS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-[#0c1d2e] leading-tight font-display">
              Beautiful, Functional, & Durable Spaces
            </h2>
            <div className="text-xs sm:text-sm text-[#5a5f64] leading-relaxed font-sans space-y-4 font-light text-justify">
              <p>
                From residential homes and apartments to commercial offices and retail spaces, we provide comprehensive solutions tailored to each client's vision and budget.
              </p>
              <p>
                Our mission is to deliver projects that exceed expectations while maintaining the highest standards of quality, safety, and professionalism.
              </p>
            </div>
            <div className="flex items-center space-x-4 pt-3">
              <div className="flex items-center space-x-2">
                <span className="bg-[#b89047]/10 text-[#0c1d2e] text-[10px] font-semibold tracking-wider px-3 py-1.5 rounded-md uppercase font-sans">100% Quality Assurance</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="bg-[#b89047]/10 text-[#0c1d2e] text-[10px] font-semibold tracking-wider px-3 py-1.5 rounded-md uppercase font-sans">Turnkey Solutions</span>
              </div>
            </div>
          </div>

          {/* Premium Illustration Image Box beside description */}
          <div className="relative group">
            <div className="absolute inset-0 bg-[#b89047] rounded-lg translate-x-2 translate-y-2 -z-10 opacity-10" />
            <div className="overflow-hidden rounded-lg border border-[#b89047]/20 aspect-video lg:aspect-[4/3] bg-gray-50">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80" 
                alt="Treyansh Office Space Design" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 3. Our Vision & Mission Cards precisely matching About layout */}
      <section id="vision-mission-section" className="py-16 bg-[#f8f9ff] border-y border-[#b89047]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Vision Card */}
            <div id="card-vision" className="bg-white p-8 sm:p-10 rounded-lg border border-[#b89047]/15 flex gap-6 items-start">
              <div className="bg-[#b89047]/10 text-[#0c1d2e] border border-[#b89047]/20 p-3 rounded-md flex-shrink-0">
                <Building2 className="h-5 w-5 text-[#b89047]" />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-semibold text-[#b89047] tracking-widest uppercase font-sans">OUR VISION</span>
                <h3 className="text-lg font-semibold text-[#0c1d2e] uppercase font-display">Our Vision</h3>
                <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">
                  To become one of India's most trusted names in construction and interior solutions by delivering excellence in every project.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div id="card-mission" className="bg-white p-8 sm:p-10 rounded-lg border border-[#b89047]/15 flex gap-6 items-start">
              <div className="bg-[#b89047]/10 text-[#0c1d2e] border border-[#b89047]/20 p-3 rounded-md flex-shrink-0">
                <Hammer className="h-5 w-5 text-[#b89047]" />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-semibold text-[#b89047] tracking-widest uppercase font-sans">OUR MISSION</span>
                <h3 className="text-lg font-semibold text-[#0c1d2e] uppercase font-display">Our Mission</h3>
                <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">
                  To provide innovative, cost-effective, and high-quality construction and interior services while building lasting relationships with our clients.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. "Foundation of Trust" Section */}
      <section id="foundation-trust-section" className="py-20 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
        <div className="text-left max-w-2xl mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#b89047] uppercase font-sans">OUR COMMITMENT</span>
          <h2 className="text-3xl font-light text-[#0c1d2e] mt-2 font-display">The Foundation of Trust</h2>
          <p className="text-xs sm:text-sm text-[#5a5f64] mt-3 font-sans leading-relaxed">
            Every transaction with Treyansh Construction & Interior is governed by robust quality metrics, site safety protocols, and rigorous fiscal hygiene.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="text-left p-6 space-y-4 border border-[#b89047]/15 rounded-lg bg-white">
            <div className="bg-[#b89047]/10 text-[#0c1d2e] border border-[#b89047]/20 p-3 rounded-md w-fit">
              <Ruler className="h-6 w-6 text-[#b89047]" />
            </div>
            <h3 className="text-base font-semibold text-[#0c1d2e] uppercase tracking-wide font-sans">Quality</h3>
            <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">
              We use trusted materials and proven construction methods. We run extensive checks on site to ensure durable craftsmanship.
            </p>
          </div>

          <div className="text-left p-6 space-y-4 border border-[#b89047]/15 rounded-lg bg-white">
            <div className="bg-[#b89047]/10 text-[#0c1d2e] border border-[#b89047]/20 p-3 rounded-md w-fit">
              <HardHat className="h-6 w-6 text-[#b89047]" />
            </div>
            <h3 className="text-base font-semibold text-[#0c1d2e] uppercase tracking-wide font-sans">Safety</h3>
            <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">
              Strict adherence to safety standards at every site. Protection of team members and precise engineering are top priorities.
            </p>
          </div>

          <div className="text-left p-6 space-y-4 border border-[#b89047]/15 rounded-lg bg-white">
            <div className="bg-[#b89047]/10 text-[#0c1d2e] border border-[#b89047]/20 p-3 rounded-md w-fit">
              <FileText className="h-6 w-6 text-[#b89047]" />
            </div>
            <h3 className="text-base font-semibold text-[#0c1d2e] uppercase tracking-wide font-sans">Transparency</h3>
            <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">
              Clear communication and honest project updates. Full itemization of layout estimates with no hidden margins or surprise fees.
            </p>
          </div>

        </div>
      </section>

      {/* 5. About CTA section */}
      <section id="about-cta-section" className="py-20 bg-[#0c1d2e] text-white rounded-lg mb-16 mx-4 sm:mx-8 lg:mx-16 border border-[#b89047]/20">
        <div className="max-w-4xl mx-auto text-center px-4 space-y-6">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#b89047] font-sans">COLLABORATION INVITATION</span>
          <h2 className="text-3xl font-light text-white font-display">Ready to build something extraordinary?</h2>
          <p className="text-xs text-gray-300 max-w-xl mx-auto leading-relaxed font-sans font-light">
            Whether it's your dream residence, commercial office showroom, or interior remodel, Treyansh Construction & Interior is ready to deliver.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2 max-w-md mx-auto">
            <button
              onClick={onOpenQuote}
              className="w-full sm:w-auto bg-[#b89047] text-white border border-[#b89047]/30 hover:bg-white hover:text-[#0c1d2e] text-xs font-semibold tracking-wider uppercase px-7 py-3.5 rounded-md transition-all cursor-pointer"
            >
              Schedule a Consultation
            </button>
            <button
              onClick={() => onNavigate(ActiveTab.HOME)}
              className="w-full sm:w-auto bg-transparent text-white border border-white/20 hover:bg-white/5 text-xs font-semibold tracking-wider uppercase px-7 py-3.5 rounded-md transition-all cursor-pointer"
            >
              View Our Portfolio
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
