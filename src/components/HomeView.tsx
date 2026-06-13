/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ActiveTab, Project } from "../types";
import { ArrowRight, Sparkles, Building2, HardHat, DraftingCompass, Hammer, Ruler, Wrench, Clock, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface HomeViewProps {
  onNavigate: (tab: ActiveTab) => void;
  onOpenQuote: (serviceType?: string) => void;
  onSelectProject: (project: Project) => void;
}

const FEATURED_PROJECTS: Project[] = [
  {
    id: "proj1",
    title: "The Concrete Monolith Residence",
    category: "Residential Architecture",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    location: "Sukhdev Vihar, New Delhi",
    year: "2025",
    area: "6,500 Sq. Ft.",
    description: "A premium structural monolith utilizing clean modernist lines, dynamic floor-to-ceiling performance glazing, and seamless indoor-outdoor water features."
  },
  {
    id: "proj2",
    title: "The Organic Slat Atrium",
    category: "Luxury Lobby Design",
    coverImage: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80",
    location: "Sunder Nagar, New Delhi",
    year: "2025",
    area: "4,500 Sq. Ft.",
    description: "A curated greeting lobby layout utilizing custom vertical kiln oak slats, warm embedded accentuation lighting, and custom bio-vegetative planters."
  },
  {
    id: "proj3",
    title: "The Artisan Culinary Atelier",
    category: "Bespoke Royal Kitchen",
    coverImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
    location: "DLF Phase IV, Gurugram NCR",
    year: "2024",
    area: "3,800 Sq. Ft.",
    description: "An interior turnaround integrating custom light grey paneling, polished marble countertops, and handcrafted glass-globe culinary pendants."
  },
  {
    id: "proj4",
    title: "The Floating Oak Staircase",
    category: "Structural Engineering",
    coverImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    location: "Golf Links, New Delhi",
    year: "2026",
    area: "7,200 Sq. Ft.",
    description: "A highly-engineered cantilevered structural feature combining premium solid oak stair treads, hidden structural frames, and heavy-duty glass balustrades."
  }
];

function BeforeAfterHeroSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches && e.touches[0]) {
      setIsDragging(true);
      handleMove(e.touches[0].clientX);
    }
  };

  React.useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false);
    };
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      className="relative w-full aspect-[4/3] sm:aspect-[1.5] lg:aspect-[4/3] xl:aspect-[1.4] rounded-lg overflow-hidden select-none border border-[#b89047]/30 shadow-2xl group cursor-ew-resize bg-[#0c1d2e]"
    >
      {/* Before Image - Underlying */}
      <img 
        src="https://lh3.googleusercontent.com/d/1x4SF_hRR-amBHRNjXnm-7Xxulkfi7o3L" 
        alt="Skeletal architectural state before completion"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      
      {/* Overlay labels (Non-clipped underlying) */}
      <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 text-[10px] font-mono tracking-widest text-[#c5c6cd] uppercase pointer-events-none rounded-md border border-white/5">
        BEFORE
      </div>

      {/* After Image - Clipped layer above */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img 
          src="https://lh3.googleusercontent.com/d/1odmhavNZeVfXkIJSmp_B0ErD0yzBeJ4W" 
          alt="Completed Luxury Residence"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-[#0c1d2e]/90 backdrop-blur-md px-3 py-1 text-[10px] font-mono tracking-widest text-[#b89047] uppercase pointer-events-none rounded-md border border-[#b89047]/30">
          AFTER
        </div>
      </div>

      {/* Slider Line Divider */}
      <div 
        className="absolute top-0 bottom-0 w-[2px] bg-[#b89047] cursor-ew-resize z-20 shadow-[0_0_12px_rgba(184,144,71,0.6)]"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Handle Central Pulsing Button */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#0c1d2e]/95 border-2 border-[#b89047] rounded-full flex items-center justify-center shadow-2xl z-20 group-hover:scale-110 active:scale-95 transition-all duration-150">
          <svg className="w-4 h-4 text-[#b89047]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l-4 4 4 4m8-8l4 4-4 4" />
          </svg>
        </div>
      </div>

      {/* Interactive Tooltip Call-To-Action */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/65 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2 pointer-events-none select-none opacity-80 group-hover:opacity-100 transition-opacity duration-300">
        <span className="w-1.5 h-1.5 rounded-full bg-[#b89047] animate-ping" />
        <span className="text-[10px] font-sans tracking-widest text-[#fafbfc] uppercase font-medium">Drag Slider</span>
      </div>
    </div>
  );
}

export default function HomeView({ onNavigate, onOpenQuote, onSelectProject }: HomeViewProps) {

  return (
    <div id="home-view" className="bg-[#fafbfc] text-[#0c1d2e]">
      
      {/* 1. Hero Section */}
      <section 
        id="hero-section" 
        className="relative min-h-[90vh] flex flex-col justify-center bg-[#0c1d2e] text-white pt-16 pb-20 px-4 sm:px-8 lg:px-16 overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(135deg, rgba(12, 29, 46, 0.98) 40%, rgba(12, 29, 46, 0.92) 100%), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px]" />
        
        <div className="relative max-w-7xl mx-auto w-full z-10 flex flex-col space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Vision / Copy */}
            <div id="hero-vision-column" className="lg:col-span-6 xl:col-span-7 flex flex-col space-y-8">
              
              {/* Subtitle Accent - Rectangular custom chip with no border */}
              <div id="hero-tag-container" className="flex items-center space-x-2 w-fit bg-white/5 border border-[#b89047]/20 px-3.5 py-1.5 rounded-md animate-fade-in-up">
                <HardHat className="h-3.5 w-3.5 text-[#b89047]" />
                <span id="hero-subtitle-tag" className="text-[11px] font-semibold tracking-widest uppercase font-sans text-[#b89047]">
                  TREYANSH CONSTRUCTION & INTERIOR
                </span>
              </div>

              {/* Heading */}
              <h1 
                id="hero-main-title" 
                className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.15] text-white font-display"
              >
                Shaping Spaces,<br />
                <span className="font-semibold text-[#b89047]">Elevating Lifestyles</span>
              </h1>

              {/* Body Description */}
              <p 
                id="hero-desc-para" 
                className="text-base sm:text-lg text-gray-300 font-sans font-light max-w-xl leading-relaxed"
              >
                We deliver residential, commercial, and renovation projects with a commitment to quality, transparency, and timely completion.
              </p>

              {/* Operational CTAs */}
              <div id="hero-cta-group" className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  id="hero-btn-portfolio"
                  onClick={() => {
                    const gallery = document.getElementById("projects-gallery");
                    if (gallery) gallery.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group flex items-center justify-center gap-2 bg-white text-[#0c1d2e] hover:bg-[#b89047] hover:text-white px-7 py-4 rounded-md text-xs font-semibold tracking-widest uppercase transition-all duration-200 cursor-pointer shadow-sm"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1.5 text-current" />
                </button>
                <button
                  id="hero-btn-process"
                  onClick={() => onNavigate(ActiveTab.PROCESS)}
                  className="flex items-center justify-center gap-2 bg-[#0c1d2e] hover:bg-black text-white border border-[#b89047]/30 px-7 py-4 rounded-md text-xs font-semibold tracking-widest uppercase transition-all duration-200 cursor-pointer"
                >
                  Our Methodology
                </button>
              </div>

            </div>

            {/* Right Column: Before / After Slider */}
            <div id="hero-slider-column" className="lg:col-span-6 xl:col-span-5 w-full flex justify-center animate-fade-in">
              <BeforeAfterHeroSlider />
            </div>

          </div>

          {/* Established Excellence Division Banner / Divider */}
          <div id="hero-established-excellence" className="pt-12 mt-12 border-t border-[#b89047]/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-semibold tracking-[0.25em] text-[#b89047]">ESTABLISHED EXCELLENCE</span>
              <span className="text-xl font-medium font-sans text-white mt-1">Guiding India's Structural Horizon</span>
            </div>
            <div className="grid grid-cols-3 gap-6 sm:gap-12 md:gap-16">
              <div>
                <span className="block text-2xl sm:text-3xl font-light text-[#b89047]">12+</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-sans">Years Active</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-light text-[#b89047]">140+</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-sans">Projects Done</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-light text-[#b89047]">100%</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-sans">Transparency</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section id="why-choose-us-section" className="py-20 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-semibold tracking-[0.15em] text-[#b89047] uppercase block mb-1 font-sans">PROVEN STANDARD CERTIFIED</span>
          <h2 className="text-3xl sm:text-4xl font-light text-[#0c1d2e] font-display">Why Choose Us?</h2>
          <p className="text-xs sm:text-sm text-[#5a5f64] mt-2 font-sans font-light max-w-lg">
            We deliver exceptional craftsmanship under rigid compliance frameworks, guaranteeing a professional and stress-free journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="group bg-white p-8 border border-[#b89047]/15 hover:border-[#b89047] transition-all duration-300 relative flex flex-col justify-between overflow-hidden rounded-lg">
            <span className="text-[#b89047]/10 font-mono text-5xl font-bold absolute top-6 right-6 select-none">01</span>
            <div>
              <div className="bg-[#b89047]/5 border border-[#b89047]/15 p-3 rounded-md w-fit transition-all duration-300 group-hover:bg-[#0c1d2e] group-hover:border-[#0c1d2e] mb-6">
                <HardHat className="h-5 w-5 text-[#b89047] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#0c1d2e] uppercase text-xs tracking-widest mb-2 font-sans">Expert Build Team</h3>
              <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">Highly skilled civil engineers, architects, project managers, and supervisors overseeing every milestone.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group bg-white p-8 border border-[#b89047]/15 hover:border-[#b89047] transition-all duration-300 relative flex flex-col justify-between overflow-hidden rounded-lg">
            <span className="text-[#b89047]/10 font-mono text-5xl font-bold absolute top-6 right-6 select-none">02</span>
            <div>
              <div className="bg-[#b89047]/5 border border-[#b89047]/15 p-3 rounded-md w-fit transition-all duration-300 group-hover:bg-[#0c1d2e] group-hover:border-[#0c1d2e] mb-6">
                <Hammer className="h-5 w-5 text-[#b89047] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#0c1d2e] uppercase text-xs tracking-widest mb-2 font-sans">Premium Materials</h3>
              <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">Adhering to certified grade standards, intensive lab assessments, and clean manual structural finishes.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group bg-white p-8 border border-[#b89047]/15 hover:border-[#b89047] transition-all duration-300 relative flex flex-col justify-between overflow-hidden rounded-lg">
            <span className="text-[#b89047]/10 font-mono text-5xl font-bold absolute top-6 right-6 select-none">03</span>
            <div>
              <div className="bg-[#b89047]/5 border border-[#b89047]/15 p-3 rounded-md w-fit transition-all duration-300 group-hover:bg-[#0c1d2e] group-hover:border-[#0c1d2e] mb-6">
                <Ruler className="h-5 w-5 text-[#b89047] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#0c1d2e] uppercase text-xs tracking-widest mb-2 font-sans">Transparent Pricing</h3>
              <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">Detailed itemized Bills of Quantities (BOQ), zero hidden markups, and clear, structured cost frameworks.</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="group bg-white p-8 border border-[#b89047]/15 hover:border-[#b89047] transition-all duration-300 relative flex flex-col justify-between overflow-hidden rounded-lg">
            <span className="text-[#b89047]/10 font-mono text-5xl font-bold absolute top-6 right-6 select-none">04</span>
            <div>
              <div className="bg-[#b89047]/5 border border-[#b89047]/15 p-3 rounded-md w-fit transition-all duration-300 group-hover:bg-[#0c1d2e] group-hover:border-[#0c1d2e] mb-6">
                <Clock className="h-5 w-5 text-[#b89047] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#0c1d2e] uppercase text-xs tracking-widest mb-2 font-sans">On-Time Delivery</h3>
              <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">Strict scheduling algorithms, rapid material procurement, and rigorous timeline compliance goals.</p>
            </div>
          </div>

          {/* Card 5 */}
          <div className="group bg-white p-8 border border-[#b89047]/15 hover:border-[#b89047] transition-all duration-300 relative flex flex-col justify-between overflow-hidden rounded-lg">
            <span className="text-[#b89047]/10 font-mono text-5xl font-bold absolute top-6 right-6 select-none">05</span>
            <div>
              <div className="bg-[#b89047]/5 border border-[#b89047]/15 p-3 rounded-md w-fit transition-all duration-300 group-hover:bg-[#0c1d2e] group-hover:border-[#0c1d2e] mb-6">
                <DraftingCompass className="h-5 w-5 text-[#b89047] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#0c1d2e] uppercase text-xs tracking-widest mb-2 font-sans">Architectural Solutions</h3>
              <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">Innovative floor layouts, ergonomic space planning, and premium aesthetic design ideas tailored to you.</p>
            </div>
          </div>

          {/* Card 6 */}
          <div className="group bg-white p-8 border border-[#b89047]/15 hover:border-[#b89047] transition-all duration-300 relative flex flex-col justify-between overflow-hidden rounded-lg">
            <span className="text-[#b89047]/10 font-mono text-5xl font-bold absolute top-6 right-6 select-none">06</span>
            <div>
              <div className="bg-[#b89047]/5 border border-[#b89047]/15 p-3 rounded-md w-fit transition-all duration-300 group-hover:bg-[#0c1d2e] group-hover:border-[#0c1d2e] mb-6">
                <Building2 className="h-5 w-5 text-[#b89047] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#0c1d2e] uppercase text-xs tracking-widest mb-2 font-sans">Turnkey Execution</h3>
              <p className="text-xs text-[#5a5f64] leading-relaxed font-sans font-light">Flawless end-to-end management covering approvals, vendor oversight, and standard design-and-build delivery.</p>
            </div>
          </div>

          {/* Card 7 - Styled as full width or elegant bottom bar block if needed, let's make it a prominent 100% block representing personalized care */}
          <div className="group bg-gradient-to-r from-[#0c1d2e] to-[#0a1827] p-8 border border-[#b89047]/20 hover:border-[#b89047] transition-all duration-300 relative flex flex-col sm:flex-row sm:items-center justify-between overflow-hidden rounded-lg md:col-span-2 lg:col-span-3 gap-6">
            <div className="z-10 max-w-2xl">
              <h3 className="font-semibold text-white uppercase text-xs tracking-widest mb-2 font-sans flex items-center gap-2">
                <Wrench className="h-4 w-4 text-[#b89047]" />
                Customer-Centric Care
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
                We design with your specific patterns in mind. Standard support includes localized status updates, private communication schedules, and post-possession maintenance.
              </p>
            </div>
            <button 
              onClick={() => onNavigate(ActiveTab.CONTACT)}
              className="z-10 w-fit shrink-0 bg-[#b89047] hover:bg-white text-white hover:text-[#0c1d2e] transition-all duration-300 uppercase tracking-widest text-[11px] font-bold px-6 py-3 border border-[#b89047]/30 rounded-md cursor-pointer"
            >
              Get Integrated Support
            </button>
          </div>

        </div>
      </section>

      {/* 3. Featured Portfolio Gallery */}
      <section id="projects-gallery" className="py-24 bg-[#f3f7fc] border-y border-[#b89047]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4.5xl font-light text-[#0c1d2e] tracking-tight font-display">
                Signature Projects
              </h2>
              <p className="text-sm text-[#5a5f64] mt-2 font-sans font-light">
                A curated showcase of our architectural milestones.
              </p>
            </div>
            
            <button
              onClick={() => onNavigate(ActiveTab.SERVICES)}
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0c1d2e] hover:text-[#b89047] transition-all duration-300 mt-4 md:mt-0 font-sans cursor-pointer group uppercase tracking-widest"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Asymmetric Visual Grid of Projects */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-8">
            
            {/* Left Column: Big/Tall Card - Concrete Monolith Villa */}
            <div className="lg:col-span-6 flex flex-col">
              <div 
                onClick={() => onSelectProject(FEATURED_PROJECTS[0])}
                className="group relative overflow-hidden rounded-lg cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 bg-[#eef3f9] flex-grow flex aspect-[3/4] lg:aspect-auto min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] w-full"
              >
                <img 
                  src={FEATURED_PROJECTS[0].coverImage} 
                  alt={FEATURED_PROJECTS[0].title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f31]/95 via-[#0e1f31]/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-350" />
                
                <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10 text-white flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-350">
                  <span className="text-[10px] uppercase tracking-widest text-[#b89047] font-semibold mb-2 block">
                    {FEATURED_PROJECTS[0].category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-light tracking-wide text-white font-display mb-2">
                    {FEATURED_PROJECTS[0].title}
                  </h3>
                  <p className="text-xs text-gray-300 max-w-md max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 overflow-hidden transition-all duration-500 leading-relaxed font-light">
                    {FEATURED_PROJECTS[0].description}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#b89047] uppercase tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                    <span>Explore Spec & Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Divided Layout */}
            <div className="lg:col-span-6 flex flex-col gap-8">
              
              {/* Top Row: Organic Wood Slat Atrium */}
              <div 
                onClick={() => onSelectProject(FEATURED_PROJECTS[1])}
                className="group relative overflow-hidden rounded-lg cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 bg-[#eef3f9] h-[220px] sm:h-[280px] w-full"
              >
                <img 
                  src={FEATURED_PROJECTS[1].coverImage} 
                  alt={FEATURED_PROJECTS[1].title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f31]/95 via-[#0e1f31]/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-350" />
                
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-350">
                  <span className="text-[10px] uppercase tracking-widest text-[#b89047] font-semibold mb-1 block">
                    {FEATURED_PROJECTS[1].category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-light tracking-wide text-white font-display mb-1">
                    {FEATURED_PROJECTS[1].title}
                  </h3>
                  <p className="text-xs text-gray-300 max-w-md max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 overflow-hidden transition-all duration-500 leading-relaxed font-light">
                    {FEATURED_PROJECTS[1].description}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#b89047] uppercase tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                    <span>Explore Spec & Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>

              {/* Bottom Row: Split Grid of 2 detailed items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 flex-grow">
                
                {/* Left Card: Artisan Culinary Kitchen */}
                <div 
                  onClick={() => onSelectProject(FEATURED_PROJECTS[2])}
                  className="group relative overflow-hidden rounded-lg cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 bg-[#eef3f9] h-[240px] sm:h-auto min-h-[240px] w-full"
                >
                  <img 
                    src={FEATURED_PROJECTS[2].coverImage} 
                    alt={FEATURED_PROJECTS[2].title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f31]/95 via-[#0e1f31]/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-350" />
                  
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-350">
                    <span className="text-[10px] uppercase tracking-widest text-[#b89047] font-semibold mb-1 block">
                      {FEATURED_PROJECTS[2].category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-light tracking-wide text-white font-display mb-1">
                      {FEATURED_PROJECTS[2].title}
                    </h3>
                    <p className="text-[11px] text-gray-300 max-w-xs max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 overflow-hidden transition-all duration-500 leading-relaxed font-light">
                      {FEATURED_PROJECTS[2].description}
                    </p>
                    <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#b89047] uppercase tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                      <span>Explore Spec & Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>

                {/* Right Card: Floating Staircase */}
                <div 
                  onClick={() => onSelectProject(FEATURED_PROJECTS[3])}
                  className="group relative overflow-hidden rounded-lg cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 bg-[#eef3f9] h-[240px] sm:h-auto min-h-[240px] w-full"
                >
                  <img 
                    src={FEATURED_PROJECTS[3].coverImage} 
                    alt={FEATURED_PROJECTS[3].title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f31]/95 via-[#0e1f31]/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-350" />
                  
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-350">
                    <span className="text-[10px] uppercase tracking-widest text-[#b89047] font-semibold mb-1 block">
                      {FEATURED_PROJECTS[3].category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-light tracking-wide text-white font-display mb-1">
                      {FEATURED_PROJECTS[3].title}
                    </h3>
                    <p className="text-[11px] text-gray-300 max-w-xs max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 overflow-hidden transition-all duration-500 leading-relaxed font-light">
                      {FEATURED_PROJECTS[3].description}
                    </p>
                    <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#b89047] uppercase tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                      <span>Explore Spec & Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>



      {/* 5. Custom CTA Banner Section */}
      <section 
        id="cta-teaser" 
        className="bg-[#101d33] text-white py-20 px-4 sm:px-8 lg:px-16 text-center relative overflow-hidden"
      >
        <div className="absolute inset-x-0 bottom-0 top-0 opacity-10 bg-grid-white/[0.02] bg-[size:40px_40px]" />
        <div className="relative max-w-4xl mx-auto z-10 flex flex-col items-center space-y-6">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#7985a0] uppercase">START YOUR JOURNEY TODAY</span>
          <h2 className="text-3xl sm:text-4xl font-light text-white">Ready to elevate your everyday living space?</h2>
          <p className="text-sm text-gray-300 max-w-2xl leading-relaxed font-sans">
            Connect directly with Treyansh Construction & Interior's core structural advisors. Receive a clear, itemized Bill of Quantities (BOQ) with absolutely zero pressure or hidden charges.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenQuote}
              className="bg-[#00030c] hover:bg-[#1a2b44] text-white border border-[#c5c6cd]/30 font-semibold tracking-widest uppercase text-xs px-8 py-4 rounded-md transition-all cursor-pointer"
            >
              Get Itemized Estimate
            </button>
            <button
              onClick={() => onNavigate(ActiveTab.CONTACT)}
              className="bg-transparent hover:bg-white/5 text-white border border-white/20 font-semibold tracking-widest uppercase text-xs px-8 py-4 rounded-md transition-all cursor-pointer"
            >
              Book Face-to-Face Meeting
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
