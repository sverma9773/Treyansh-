/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ClipboardList, DraftingCompass, Hammer, CheckSquare, HardHat } from "lucide-react";
import { ProcessStep } from "../types";

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "step1",
    stepNumber: "01",
    title: "Concept & Estimation",
    subtitle: "Initial Vision & Estimate",
    description: "We outline your initial goals, map project details, and provide precise cost estimation & structural budgeting before starting.",
    image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80",
    details: [
      "Initial consultation and requirements review",
      "Detailed design brief definition",
      "Cost estimation & structural budgeting"
    ]
  },
  {
    id: "step2",
    stepNumber: "02",
    title: "Design & Detail",
    subtitle: "Space & Aesthetics Blueprint",
    description: "We craft robust architectural blueprints, 2D layouts, and stunning 3D models coupled with carefully selected premium materials.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    details: [
      "Space planning & 2D layout drafting",
      "3D perspective modeling & elevation drawings",
      "Complete material selections"
    ]
  },
  {
    id: "step3",
    stepNumber: "03",
    title: "Execution & Progress",
    subtitle: "On-site Construction Operations",
    description: "Our skilled civil engineers initiate heavy construction with a persistent quality checklist, ensuring exact standards.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    details: [
      "Quality checklist civil works & installation",
      "Real-time updates & continuous site monitoring",
      "Handover-certified milestones"
    ]
  },
  {
    id: "step4",
    stepNumber: "04",
    title: "Completion & Handover",
    subtitle: "Turnkey Key Transfer",
    description: "We execute a detailed quality audit, ensure a clean space, and hand over the keys to your dream layout with proper certifications.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    details: [
      "Final review inspection",
      "Site cleanup & deep sanitization",
      "Turnkey keys handling ceremony"
    ]
  }
];

export default function ProcessView() {
  return (
    <div id="process-view" className="bg-[#f8f9ff] text-[#121c28]">
      
      {/* 1. Page Header Block */}
      <section id="process-header" className="py-20 bg-[#f8f9ff] border-b border-[#c5c6cd]/25 px-4 sm:px-8 lg:px-16 text-left max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#b89047] uppercase flex items-center gap-1.5">
            <HardHat className="h-4 w-4 text-[#b89047]" />
            OUR STRUCTURED TIMELINE
          </span>
          <h1 className="text-4xl sm:text-5xl font-light text-[#00030c] tracking-tight leading-tight">
            Precision in Every Step
          </h1>
          <p className="text-sm text-[#5a5f64] max-w-3xl leading-relaxed font-sans">
            From initial concept to final handover, our highly structured methodology ensures architectural excellence and functional beauty for Treyansh Construction & Interior projects.
          </p>
        </div>
      </section>

      {/* 2. Vertical Timeline Container */}
      <section id="timeline-container-section" className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-16 pb-24">
        
        {/* Center line (visible on md screens up) */}
        <div className="absolute left-1/2 transform -translate-x-1/2 top-10 bottom-10 w-0.5 border-l border-dashed border-[#c5c6cd] hidden md:block" />

        <div className="space-y-16 md:space-y-24">
          {PROCESS_STEPS.map((step, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                id={`timeline-row-${step.id}`}
                key={step.id} 
                className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-12 ${
                  isEven ? "" : "md:flex-row-reverse"
                }`}
              >
                
                {/* 1. Rectangular Step Number Marker on central axis */}
                <div className="absolute left-1/2 transform -translate-x-1/2 top-4 w-12 h-8 bg-[#0c1d2e] text-white rounded-md flex items-center justify-center border border-[#b89047]/30 z-10 hidden md:flex font-semibold text-xs tracking-wider">
                  {step.stepNumber}
                </div>
 
                {/* 2. Textual description side */}
                <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4 font-sans">
                  {/* Mobile header (shows rectangular step number) */}
                  <div className="flex items-center space-x-3 md:hidden">
                    <span className="bg-[#0c1d2e] text-white text-xs font-semibold w-8 h-6 rounded-md flex items-center justify-center">
                      {step.stepNumber}
                    </span>
                    <span className="text-[11px] font-semibold text-[#0c1d2e] uppercase tracking-widest flex items-center gap-1.5">
                      {step.id === "step1" && <ClipboardList className="h-3.5 w-3.5 text-[#b89047]" />}
                      {step.id === "step2" && <DraftingCompass className="h-3.5 w-3.5 text-[#b89047]" />}
                      {step.id === "step3" && <Hammer className="h-3.5 w-3.5 text-[#b89047]" />}
                      {step.id === "step4" && <CheckSquare className="h-3.5 w-3.5 text-[#b89047]" />}
                      {step.subtitle}
                    </span>
                  </div>
 
                  <span className="text-[10px] font-semibold text-[#b89047] uppercase tracking-widest hidden md:flex items-center gap-1.5">
                    {step.id === "step1" && <ClipboardList className="h-3.5 w-3.5 text-[#b89047]" />}
                    {step.id === "step2" && <DraftingCompass className="h-3.5 w-3.5 text-[#b89047]" />}
                    {step.id === "step3" && <Hammer className="h-3.5 w-3.5 text-[#b89047]" />}
                    {step.id === "step4" && <CheckSquare className="h-3.5 w-3.5 text-[#b89047]" />}
                    {step.subtitle}
                  </span>
                  
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#0c1d2e] leading-tight uppercase font-display">
                    {step.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-[#5a5f64] leading-relaxed text-justify font-light">
                    {step.description}
                  </p>
 
                  <div className="bg-white border border-[#b89047]/15 p-5 rounded-lg">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[#0c1d2e] block mb-2 font-sans">
                      Key Deliverables
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#5a5f64]">
                      {step.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2">
                          <span className="text-[#b89047] font-semibold select-none mt-0.5">•</span>
                          <span className="font-light">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
 
                {/* 3. Photography Side */}
                <div className="w-full md:w-1/2">
                   <div className="relative overflow-hidden rounded-lg border border-[#b89047]/15 aspect-video md:aspect-[4/3] bg-gray-50">
                    <img 
                      src={step.image} 
                      alt={step.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80";
                      }}
                    />
                  </div>
                </div>
 
              </div>
            );
          })}
        </div>
      </section>
 
      {/* 3. Operational Guarantees Banner */}
      <section id="process-commitment" className="bg-[#0c1d2e] text-white py-20 px-4 sm:px-8 lg:px-16 border-t border-[#b89047]/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <div className="text-[#b89047] font-semibold text-2xl font-mono">01</div>
            <h4 className="text-base font-semibold uppercase tracking-wider text-white">Fast Permitting</h4>
            <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
              We leverage expert municipal legal advisors to rapidly obtain civil clearance approvals, commercial licenses, energy grids, and water authorizations.
            </p>
          </div>
 
          <div className="space-y-3">
            <div className="text-[#b89047] font-semibold text-2xl font-mono">02</div>
            <h4 className="text-base font-semibold uppercase tracking-wider text-white">Static Budgeting</h4>
            <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
              No financial surprises. Upon sign-off on our itemized BOQ, the cost of materials is locked in, absorbing volatile market fluctuations for civil components.
            </p>
          </div>
 
          <div className="space-y-3">
            <div className="text-[#b89047] font-semibold text-2xl font-mono">03</div>
            <h4 className="text-base font-semibold uppercase tracking-wider text-white">Milestone Aligned</h4>
            <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
              Release payouts strictly as specific, on-site, physical checks are finalized, and officially approved by independent surveyors.
            </p>
          </div>
 
          <div className="space-y-3">
            <div className="text-[#b89047] font-semibold text-2xl font-mono">04</div>
            <h4 className="text-base font-semibold uppercase tracking-wider text-white">Multi-Year Security</h4>
            <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
              We stand behind our steel framing structures, offering certified warranty certificates on waterproofing, civil shells, and deep foundational coatings.
            </p>
          </div>
 
        </div>
      </section>

    </div>
  );
}
