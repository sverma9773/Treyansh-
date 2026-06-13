/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { Project } from "../types";
import { X, MapPin, Calendar, Layout } from "lucide-react";

interface ProjectDetailModalProps {
  project: Project;
  onClose: () => void;
  onOpenQuote: (serviceType?: string) => void;
}

export default function ProjectDetailModal({ project, onClose, onOpenQuote }: ProjectDetailModalProps) {
  // Prevent body scrolling when the modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div 
      id="project-detail-modal" 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-hidden"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg w-full max-w-3xl max-h-[85vh] overflow-y-auto shadow-2xl relative border border-[#c5c6cd] flex flex-col animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 sm:h-80 bg-[#101d33] flex-shrink-0">
          <img 
            src={project.coverImage} 
            alt={project.title} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#00030c]/90 via-transparent to-black/15 flex flex-col justify-end p-6 sm:p-8">
            <span className="bg-[#00030c] border border-[#c5c6cd]/25 text-white text-[10px] uppercase font-semibold tracking-widest px-2.5 py-1 w-fit rounded-md mb-2">
              {project.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-light text-white font-sans uppercase">
              {project.title}
            </h3>
          </div>
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 bg-[#00030c]/80 hover:bg-black text-white rounded-md border border-[#c5c6cd]/35 h-8 w-8 flex items-center justify-center cursor-pointer transition-colors z-10"
            aria-label="Close Modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5 bg-[#f8f9ff] flex-grow">
          {/* Project Metrics */}
          <div className="grid grid-cols-3 gap-4 border-b border-[#c5c6cd]/40 pb-4 text-center">
            <div className="flex flex-col items-center justify-center">
              <MapPin className="h-4 w-4 text-[#b89047] mb-1" />
              <span className="block text-[10px] text-[#5a5f64] uppercase tracking-widest font-mono">Location</span>
              <span className="font-semibold text-[11px] sm:text-xs text-[#00030c] uppercase">{project.location}</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <Calendar className="h-4 w-4 text-[#b89047] mb-1" />
              <span className="block text-[10px] text-[#5a5f64] uppercase tracking-widest font-mono">Year Done</span>
              <span className="font-semibold text-[11px] sm:text-xs text-[#00030c]">{project.year}</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <Layout className="h-4 w-4 text-[#b89047] mb-1" />
              <span className="block text-[10px] text-[#5a5f64] uppercase tracking-widest font-mono">Scale Area</span>
              <span className="font-semibold text-[11px] sm:text-xs text-[#00030c]">{project.area}</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#00030c] mb-2 font-sans">[ Detailed Architectural Spec ]</h4>
            <p className="text-xs text-[#5a5f64] leading-relaxed font-sans">
              {project.description}
            </p>
            <p className="text-[11px] text-[#5a5f64] leading-relaxed font-sans mt-3 border-l-2 border-[#00030c] pl-3.5 italic">
              This Treyansh landmark embodies meticulous structural coordination, featuring raw thermal brick cladding, customized spatial sizing overlays, earthquake resilient beam frames, and high performance triple-layered sound reduction glass systems.
            </p>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-[#c5c6cd]/25">
            <button
              onClick={onClose}
              className="bg-[#f2f4f8] hover:bg-[#e2e5ec] text-[#5a5f64] text-xs font-semibold uppercase tracking-wider py-2.5 px-5 rounded-md border border-[#c5c6cd]/40 transition-colors cursor-pointer"
            >
              Close Details
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenQuote();
              }}
              className="bg-[#00030c] hover:bg-[#101d33] text-white text-xs font-semibold uppercase tracking-wider py-2.5 px-5 rounded-md transition-colors cursor-pointer"
            >
              Quote for Similar Structure
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
