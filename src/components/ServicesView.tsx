/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ServiceDetail } from "../types";
import { DraftingCompass, HardHat, Home, MonitorPlay, Sparkles, Paintbrush, Hammer, CheckCircle } from "lucide-react";

const CORE_SERVICES: ServiceDetail[] = [
  {
    id: "serv1",
    title: "Construction Services",
    shortDesc: "Building dreams with residential, commercial, and renovation civil construction.",
    longDesc: "We deliver exceptional quality structure construction, ensuring robustness, compliance, and strength for all foundations, RCC frames, and brick masonry.",
    iconName: "HardHat",
    features: [
      "Residential & Commercial Building Construction",
      "RCC Structure Work & Site Supervision",
      "Building Renovation, Extension & Waterproofing Solutions"
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "serv2",
    title: "Interior Design & Execution",
    shortDesc: "Providing beautiful modular kitchens, custom bedroom wardrobes, and flawless layouts.",
    longDesc: "We elevate your lifestyles with premium interior solutions. From initial furniture modeling to false ceilings, wall paneling, and strategic lighting.",
    iconName: "Paintbrush",
    features: [
      "Modular Kitchens & Living Room Design",
      "Bedroom Interiors, Wardrobes & Storage Solutions",
      "False Ceiling, Wall Paneling & Lighting Execution"
    ],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "serv3",
    title: "Architectural Services",
    shortDesc: "Detailed floor plans, 2D layouts, working drawings, and 3D elevation designs.",
    longDesc: "Our architects map out exact floor blueprints, structural calculations, structural drawings, and municipal approval layouts to verify compliance.",
    iconName: "DraftingCompass",
    features: [
      "Floor Plan Design & 2D Layouts",
      "3D Elevation & Working Drawings",
      "Structural & Municipal Approval Drawings"
    ],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "serv4",
    title: "Project Management",
    shortDesc: "Complete timeline management, site monitoring, cost estimation, and vendor control.",
    longDesc: "We control every stage of construction to guarantee on-time project delivery, transparent milestone reviews, and lab-certified material control.",
    iconName: "Hammer",
    features: [
      "Detailed Cost Estimation & Material Planning",
      "Vendor Coordination & Quality Control Checks",
      "Continuous Timeline Management & Active Site Monitoring"
    ],
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80"
  }
];

export default function ServicesView() {
  const [selectedService, setSelectedService] = useState<string>("serv1");

  const activeService = CORE_SERVICES.find(s => s.id === selectedService) || CORE_SERVICES[0];

  return (
    <div id="services-view" className="bg-[#f8f9ff] text-[#121c28]">
      
      {/* 1. Header Section */}
      <section id="services-header" className="py-20 bg-[#f8f9ff] border-b border-[#c5c6cd]/25 px-4 sm:px-8 lg:px-16 text-left max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#b89047] uppercase flex items-center gap-1.5">
            <HardHat className="h-4 w-4 text-[#b89047]" />
            ENGINEERING & INTERIOR MASTERWORK
          </span>
          <h1 className="text-4xl sm:text-5xl font-light text-[#00030c] tracking-tight leading-tight">
            Our Key Disciplines
          </h1>
          <p className="text-sm text-[#5a5f64] max-w-2xl leading-relaxed font-sans">
            Treyansh Construction & Interior offers complete design-to-handover architectural advisories, robust civil development, and tailored luxury interior build management services.
          </p>
        </div>
      </section>

      {/* 2. Interactive Service Showcase Grid */}
      <section id="services-grid-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Tab selectors */}
          <div className="lg:col-span-4 space-y-4 flex flex-col justify-start">
            <span className="text-[10px] font-semibold text-[#5a5f64] tracking-widest uppercase font-mono">
              SELECT A DISCIPLINE
            </span>
            {CORE_SERVICES.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedService(s.id)}
                className={`p-6 text-left rounded-md border transition-colors flex items-start gap-4 cursor-pointer ${
                  selectedService === s.id
                    ? "bg-[#0c1d2e] text-white border-[#b89047]"
                    : "bg-[#f8f9ff] text-[#5a5f64] border-[#b89047]/15 hover:border-[#b89047]/45"
                }`}
              >
                {s.id === "serv1" && <HardHat className={`h-5 w-5 mt-1 flex-shrink-0 ${selectedService === s.id ? "text-[#b89047]" : "text-[#5a5f64]"}`} />}
                {s.id === "serv2" && <Paintbrush className={`h-5 w-5 mt-1 flex-shrink-0 ${selectedService === s.id ? "text-[#b89047]" : "text-[#5a5f64]"}`} />}
                {s.id === "serv3" && <DraftingCompass className={`h-5 w-5 mt-1 flex-shrink-0 ${selectedService === s.id ? "text-[#b89047]" : "text-[#5a5f64]"}`} />}
                {s.id === "serv4" && <Hammer className={`h-5 w-5 mt-1 flex-shrink-0 ${selectedService === s.id ? "text-[#b89047]" : "text-[#5a5f64]"}`} />}
                
                <div>
                  <h3 className="font-semibold text-sm sm:text-base leading-tight uppercase tracking-wider">
                    {s.title}
                  </h3>
                  <p className={`text-[11px] mt-1 line-clamp-2 ${selectedService === s.id ? "text-gray-300" : "text-[#5a5f64]"}`}>
                    {s.shortDesc}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Right: Full detail pane */}
          <div className="lg:col-span-8 bg-[#f8f9ff] rounded-lg border border-[#b89047]/15 p-6 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <div className="space-y-4">
                <span className="bg-[#0c1d2e] border border-[#b89047]/20 text-white text-[10px] font-semibold px-3 py-1.5 rounded-md w-fit uppercase font-mono">
                  Full Service Blueprint
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#0c1d2e] leading-tight uppercase font-sans">
                  {activeService.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#5a5f64] leading-relaxed font-sans text-justify font-light">
                  {activeService.longDesc}
                </p>
                
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] font-semibold text-[#b89047] uppercase tracking-widest block font-sans">
                    STANDARDS WE GUARANTEE
                  </span>
                  {activeService.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle className="h-4 w-4 text-[#b89047] mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-[#5a5f64] font-sans leading-relaxed font-light">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border border-[#b89047]/20 aspect-video md:aspect-[4/5] bg-gray-50">
                <img 
                  src={activeService.image} 
                  alt={activeService.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80";
                  }}
                />
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3. Material Grades Standard Comparison Matrix precisely built for building transparency */}
      <section id="quality-matrix-section" className="py-20 bg-white border-t border-[#b89047]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
          
          <div className="text-left max-w-2xl mb-16">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#b89047] uppercase font-sans">SPECIFICATION MATRIX</span>
            <h2 className="text-3xl font-light text-[#0c1d2e] mt-2 font-display">Material Standard Grades</h2>
            <p className="text-xs sm:text-sm text-[#5a5f64] mt-3 font-sans leading-relaxed font-light">
              We provide itemized choices categorized strictly by structure class, guaranteeing engineered longevity across every tier choice.
            </p>
          </div>

          <div id="material-comparison-table-wrapper" className="overflow-x-auto rounded-lg border border-[#b89047]/15 bg-white">
            <table className="min-w-full divide-y divide-[#b89047]/10 text-left">
              <thead className="bg-[#0c1d2e] text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-wider font-sans text-white">Structural Category</th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-wider font-sans text-gray-200">Standard Grade Budget</th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-wider font-sans text-[#b89047]">Premium Grade Executive</th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-wider font-sans text-gray-300">Imperial Ultra Luxury</th>
                </tr>
              </thead>
              <tbody id="quality-table-body" className="divide-y divide-[#b89047]/10 text-xs text-[#5a5f64]">
                
                <tr>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e] bg-[#b89047]/5">Steel reinforcement</td>
                  <td className="px-6 py-4 font-light">Sree Metal/Standard TMT Fe 500</td>
                  <td className="px-6 py-4 bg-[#b89047]/10 font-semibold text-[#0c1d2e]">Tata Tiscon or Jindal Panther TMT Fe 550D</td>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e]">Tata Tiscon Fe 600 High Ductility grade</td>
                </tr>

                <tr>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e] bg-[#b89047]/5">Cement choice</td>
                  <td className="px-6 py-4 font-light">Local Grade PPC / ACC cement</td>
                  <td className="px-6 py-4 bg-[#b89047]/10 font-semibold text-[#0c1d2e]">UltraTech Premium or Ambuja Kavach 53 Grade</td>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e]">UltraTech Weather Plus hydrophobic grade</td>
                </tr>

                <tr>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e] bg-[#b89047]/5">Internal Masonry</td>
                  <td className="px-6 py-4 font-light">Standard Red clay burnt bricks</td>
                  <td className="px-6 py-4 bg-[#b89047]/10 font-semibold text-[#0c1d2e]">Autoclaved Aerated Concrete (AAC) light blocks</td>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e]">Fly ash high-compressive lab blocks</td>
                </tr>

                <tr>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e] bg-[#b89047]/5">Glass paneling</td>
                  <td className="px-6 py-4 font-light">Single pane annealed glass 6mm</td>
                  <td className="px-6 py-4 bg-[#b89047]/10 font-semibold text-[#0c1d2e]">Saint-Gobain Low-E Double Glazed (DGU) with Argon</td>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e]">Saint-Gobain Triple Glazed (TGU) sound-proof units</td>
                </tr>

                <tr>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e] bg-[#b89047]/5">Wall Finish Shell</td>
                  <td className="px-6 py-4 font-light">Standard Putty + Asian Tractor Acrylic</td>
                  <td className="px-6 py-4 bg-[#b89047]/10 font-semibold text-[#0c1d2e]">Asian Paints Royale Luxury Emulsion (Luster)</td>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e]">Jotun Fenomastic High Sheen / Custom microtopping</td>
                </tr>

                <tr>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e] bg-[#b89047]/5">Plumbing & Sockets</td>
                  <td className="px-6 py-4 font-light">Supreme pipes, local hardware</td>
                  <td className="px-6 py-4 bg-[#b89047]/10 font-semibold text-[#0c1d2e]">Astral CPVC piping, Jaquar hardware on-wall</td>
                  <td className="px-6 py-4 font-semibold text-[#0c1d2e]">Kohler luxury series, concealed Grohe piping system</td>
                </tr>

              </tbody>
            </table>
          </div>

        </div>
      </section>

    </div>
  );
}
