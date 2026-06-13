/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, Check, HardHat, Clock, HelpCircle, FileText, CheckCircle2 } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceType?: string;
}

enum EstimatorStep {
  SERVICE_TYPE = 1,
  PLOT_SIZE = 2,
  MATERIAL_GRADE = 3,
  SUMMARY = 4
}

interface EstimateBreakdown {
  foundation: number;
  superstructure: number;
  finishing: number;
  consultancy: number;
  total: number;
}

export default function QuoteModal({ isOpen, onClose, initialServiceType = "residential" }: QuoteModalProps) {
  const [step, setStep] = useState<EstimatorStep>(EstimatorStep.SERVICE_TYPE);
  const [serviceType, setServiceType] = useState<string>(initialServiceType);
  const [plotArea, setPlotArea] = useState<number>(2000);
  const [floors, setFloors] = useState<number>(2);
  const [materialGrade, setMaterialGrade] = useState<string>("premium");
  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [exported, setExported] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setStep(EstimatorStep.SERVICE_TYPE);
      setServiceType(initialServiceType);
      setExported(false);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, initialServiceType]);

  if (!isOpen) return null;

  // Pricing constants mapping roughly to real-life standard Indian architecture rates per square feet
  const baseRates: Record<string, number> = {
    residential: 1800, // per sq ft
    commercial: 2100,
    interior: 1100,
    renovation: 1300
  };

  const gradeMultipliers: Record<string, number> = {
    standard: 1.0,
    premium: 1.25,
    luxury: 1.55
  };

  // Cost calculator
  const calculateEstimate = (): EstimateBreakdown => {
    const baseRate = baseRates[serviceType] || 1800;
    const multiplier = gradeMultipliers[materialGrade] || 1.25;
    
    // Total built up area = plotArea * floor count
    const builtUpArea = plotArea * floors;
    const coreCost = builtUpArea * baseRate * multiplier;
    
    // Itemized breakdown percentages
    const foundation = Math.floor(coreCost * 0.15);
    const superstructure = Math.floor(coreCost * 0.45);
    const finishing = Math.floor(coreCost * 0.32);
    const consultancy = Math.floor(coreCost * 0.08); // Design + supervision
    const total = foundation + superstructure + finishing + consultancy;

    return { foundation, superstructure, finishing, consultancy, total };
  };

  const handleNext = () => {
    if (step === EstimatorStep.PLOT_SIZE && (!plotArea || plotArea <= 0)) {
      alert("Please specify a valid architectural square feet area.");
      return;
    }
    setStep(prev => (prev + 1) as EstimatorStep);
  };

  const handleBack = () => {
    setStep(prev => (prev - 1) as EstimatorStep);
  };

  const handleExport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) {
      alert("Please enter your name and phone contact coordinates.");
      return;
    }
    setExported(true);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  const breakdown = calculateEstimate();

  return (
    <div id="quote-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="bg-white rounded-lg w-full max-w-2xl overflow-hidden shadow-xl border border-[#c5c6cd] flex flex-col relative max-h-[90vh]">
        
        {/* Header bar */}
        <div className="bg-[#00030c] text-white px-6 py-4.5 flex items-center justify-between border-b border-[#c5c6cd]/25">
          <div className="flex items-center space-x-2.5">
            <HardHat className="h-4.5 w-4.5 text-white" />
            <span className="text-xs font-semibold tracking-widest uppercase text-white font-mono">
              BOQ COST ADVISOR
            </span>
          </div>
          <button 
            type="button"
            onClick={onClose} 
            className="text-gray-400 hover:text-white transition-colors cursor-pointer p-1"
            aria-label="Close Estimator"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Wizard Progression Indicator */}
        <div className="bg-[#f8f9ff] border-b border-[#c5c6cd] px-6 py-3.5 flex items-center justify-between text-xs text-[#5a5f64] font-sans">
          <div className="flex items-center space-x-2">
            <span className={`h-2.5 w-2.5 rounded-md ${step >= 1 ? "bg-[#00030c]" : "bg-gray-300"}`} />
            <span className={step === 1 ? "font-bold text-[#00030c] uppercase text-[10px]" : "uppercase text-[10px]"}>Scope</span>
          </div>
          <div className="h-px w-8 bg-[#c5c6cd]" />
          <div className="flex items-center space-x-2">
            <span className={`h-2.5 w-2.5 rounded-md ${step >= 2 ? "bg-[#00030c]" : "bg-gray-300"}`} />
            <span className={step === 2 ? "font-bold text-[#00030c] uppercase text-[10px]" : "uppercase text-[10px]"}>Sizing</span>
          </div>
          <div className="h-px w-8 bg-[#c5c6cd]" />
          <div className="flex items-center space-x-2">
            <span className={`h-2.5 w-2.5 rounded-md ${step >= 3 ? "bg-[#00030c]" : "bg-gray-300"}`} />
            <span className={step === 3 ? "font-bold text-[#00030c] uppercase text-[10px]" : "uppercase text-[10px]"}>Grade</span>
          </div>
          <div className="h-px w-8 bg-[#c5c6cd]" />
          <div className="flex items-center space-x-2">
            <span className={`h-2.5 w-2.5 rounded-md ${step >= 4 ? "bg-[#00030c]" : "bg-gray-300"}`} />
            <span className={step === 4 ? "font-bold text-[#00030c] uppercase text-[10px]" : "uppercase text-[10px]"}>Estimate</span>
          </div>
        </div>

        {/* Wizard Content Shell */}
        <div className="p-6 overflow-y-auto flex-grow space-y-6">

          {/* Step 1: Choose Service Structure */}
          {step === EstimatorStep.SERVICE_TYPE && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-[#00030c] uppercase tracking-wide">Choose Service Scope</h3>
                <p className="text-xs text-[#5a5f64] font-sans mt-0.5">Select the fundamental building style matching your design interest.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <button
                  type="button"
                  onClick={() => setServiceType("residential")}
                  className={`p-5 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between h-36 ${
                    serviceType === "residential"
                      ? "border-[#00030c] bg-[#f8f9ff]"
                      : "border-[#c5c6cd] hover:border-gray-400 bg-white"
                  }`}
                >
                  <span className={`text-[10px] font-semibold uppercase tracking-wider ${serviceType === "residential" ? "text-[#00030c]" : "text-gray-400"}`}>
                    RESIDENTIAL ASSEMBLY
                  </span>
                  <div>
                    <h4 className="font-semibold text-[#00030c] uppercase text-sm leading-snug">Private Luxury Villa</h4>
                    <span className="text-[11px] text-[#5a5f64] font-sans mt-1 block">Standard base rate equivalent: Rs. 1,800 / sqft</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setServiceType("commercial")}
                  className={`p-5 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between h-36 ${
                    serviceType === "commercial"
                      ? "border-[#00030c] bg-[#f8f9ff]"
                      : "border-[#c5c6cd] hover:border-gray-400 bg-white"
                  }`}
                >
                  <span className={`text-[10px] font-semibold uppercase tracking-wider ${serviceType === "commercial" ? "text-[#00030c]" : "text-gray-400"}`}>
                    COMMERCIAL HUB
                  </span>
                  <div>
                    <h4 className="font-semibold text-[#00030c] uppercase text-sm leading-snug">Corporate Offices & Outfitting</h4>
                    <span className="text-[11px] text-[#5a5f64] font-sans mt-1 block">Standard base rate equivalent: Rs. 2,100 / sqft</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setServiceType("interior")}
                  className={`p-5 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between h-36 ${
                    serviceType === "interior"
                      ? "border-[#00030c] bg-[#f8f9ff]"
                      : "border-[#c5c6cd] hover:border-gray-400 bg-white"
                  }`}
                >
                  <span className={`text-[10px] font-semibold uppercase tracking-wider ${serviceType === "interior" ? "text-[#00030c]" : "text-gray-400"}`}>
                    INTERIOR EXCLUSIVE
                  </span>
                  <div>
                    <h4 className="font-semibold text-[#00030c] uppercase text-sm leading-snug">Bespoke Fitouts & Remodeling</h4>
                    <span className="text-[11px] text-[#5a5f64] font-sans mt-1 block">Standard base rate equivalent: Rs. 1,100 / sqft</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setServiceType("renovation")}
                  className={`p-5 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between h-36 ${
                    serviceType === "renovation"
                      ? "border-[#00030c] bg-[#f8f9ff]"
                      : "border-[#c5c6cd] hover:border-gray-400 bg-white"
                  }`}
                >
                  <span className={`text-[10px] font-semibold uppercase tracking-wider ${serviceType === "renovation" ? "text-[#00030c]" : "text-gray-400"}`}>
                    CIVIL REMODELING
                  </span>
                  <div>
                    <h4 className="font-semibold text-[#00030c] uppercase text-sm leading-snug">Ancestral Retrofitting</h4>
                    <span className="text-[11px] text-[#5a5f64] font-sans mt-1 block">Standard base rate equivalent: Rs. 1,300 / sqft</span>
                  </div>
                </button>

              </div>
            </div>
          )}

          {/* Step 2: Plot Area & Floor sizing */}
          {step === EstimatorStep.PLOT_SIZE && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-[#00030c] uppercase tracking-wide">Enter Sizing Bounds</h3>
                <p className="text-xs text-[#5a5f64] font-sans mt-0.5">Define your carpet area and vertical layout thickness.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5 bg-[#f8f9ff] p-5 border border-[#c5c6cd] rounded-lg">
                  <div className="flex justify-between items-center mb-1">
                    <label htmlFor="plotArea" className="text-xs font-semibold text-[#00030c] block uppercase">Single Floor Footprint</label>
                    <span className="text-xs text-[#00030c] font-semibold bg-white border border-[#c5c6cd] px-2.5 py-0.5 rounded-md">{plotArea} sq.ft</span>
                  </div>
                  <input
                    id="plotArea"
                    type="range"
                    min="500"
                    max="10000"
                    step="100"
                    value={plotArea}
                    onChange={(e) => setPlotArea(Number(e.target.value))}
                    className="w-full accent-[#00030c] h-2 bg-gray-200 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 uppercase tracking-widest font-mono">
                    <span>Min: 500 SQFT</span>
                    <span>Max: 10,000 SQFT</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-semibold text-[#00030c] block uppercase">Number of Vertical Floors</span>
                  <div className="grid grid-cols-4 gap-3">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setFloors(num)}
                        className={`py-3.5 text-center font-semibold text-xs border rounded-md transition-all cursor-pointer ${
                          floors === num
                            ? "bg-[#00030c] text-white border-transparent"
                            : "bg-white text-[#5a5f64] border-[#c5c6cd] hover:border-gray-400"
                        }`}
                      >
                        {num} FLOOR{num > 1 ? "S" : ""}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border border-amber-200 bg-amber-50/20 p-4 rounded-lg flex items-start gap-2.5 text-xs text-amber-800 leading-normal font-sans">
                  <Clock className="h-4.5 w-4.5 flex-shrink-0 mt-0.5 text-amber-700" />
                  <span>
                    Note: Complete residential civil heights above 4 levels (Double G + 3 stories) are governed by stricter structural municipal regulations in NCR area.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Material Grade Choice */}
          {step === EstimatorStep.MATERIAL_GRADE && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-[#00030c] uppercase tracking-wide">Custom Material Gradients</h3>
                <p className="text-xs text-[#5a5f64] font-sans mt-0.5">Choose your finishing level and material standards.</p>
              </div>

              <div className="space-y-3">
                
                <button
                  type="button"
                  onClick={() => setMaterialGrade("standard")}
                  className={`p-5 rounded-lg border text-left flex items-start gap-4 transition-all w-full cursor-pointer ${
                    materialGrade === "standard"
                      ? "border-[#00030c] bg-[#f8f9ff]"
                      : "border-[#c5c6cd] hover:border-gray-400 bg-white"
                  }`}
                >
                  <div className={`p-1.5 border flex-shrink-0 rounded-md ${materialGrade === "standard" ? "bg-[#00030c] text-white border-transparent" : "text-gray-300 border-gray-200"}`}>
                    <Check className="h-4 w-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-semibold text-[#00030c] uppercase text-sm leading-tight">Standard Executive Grade</h4>
                    <p className="text-xs text-[#5a5f64] leading-normal font-sans">
                      Standard red clay construction, OPC concrete slabs, acrylic interior paints, local certified switches. Durable and functional.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setMaterialGrade("premium")}
                  className={`p-5 rounded-lg border text-left flex items-start gap-4 transition-all w-full cursor-pointer ${
                    materialGrade === "premium"
                      ? "border-[#00030c] bg-[#f8f9ff]"
                      : "border-[#c5c6cd] hover:border-gray-400 bg-white"
                  }`}
                >
                  <div className={`p-1.5 border flex-shrink-0 rounded-md ${materialGrade === "premium" ? "bg-[#00030c] text-white border-transparent" : "text-gray-300 border-gray-200"}`}>
                    <Check className="h-4 w-4" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-[#00030c] uppercase text-sm leading-tight">Premium Grade</h4>
                      <span className="bg-[#101d33] border border-[#c5c6cd]/25 text-white text-[9px] font-bold px-2 py-0.5 rounded-md">POPULAR</span>
                    </div>
                    <p className="text-xs text-[#5a5f64] leading-normal font-sans">
                      Tata Tiscon 550D steel rebar, UltraTech Premium moisture cement, low-E Saint-Gobain acoustic double glass panes, Asian Royale emulsified sheens.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setMaterialGrade("luxury")}
                  className={`p-5 rounded-lg border text-left flex items-start gap-4 transition-all w-full cursor-pointer ${
                    materialGrade === "luxury"
                      ? "border-[#00030c] bg-[#f8f9ff]"
                      : "border-[#c5c6cd] hover:border-gray-400 bg-white"
                  }`}
                >
                  <div className={`p-1.5 border flex-shrink-0 rounded-md ${materialGrade === "luxury" ? "bg-[#00030c] text-white border-transparent" : "text-gray-300 border-gray-200"}`}>
                    <Check className="h-4 w-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-semibold text-[#00030c] uppercase text-sm leading-tight">Imperial Architectural Luxury</h4>
                    <p className="text-xs text-[#5a5f64] leading-normal font-sans">
                      High-end Italian marble, Ultra-hydrophobic concrete cast, Kohler smart layout bathroom, acoustic triple pane insulation layers, fluted cedar elements.
                    </p>
                  </div>
                </button>

              </div>
            </div>
          )}

          {/* Step 4: Finished Estimate sheet */}
          {step === EstimatorStep.SUMMARY && (
            <div className="space-y-6">
              
              {exported ? (
                <div id="export-success-panel" className="text-center py-6 space-y-4">
                   <div className="mx-auto bg-[#eef4ff] text-[#00030c] border border-[#c5c6cd] p-4 rounded-lg w-fit">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#00030c] uppercase tracking-wide">Estimate Exported Successfully</h3>
                    <p className="text-xs text-[#5a5f64] leading-relaxed font-sans max-w-sm mx-auto mt-1">
                      Our estimation desk has cataloged your requirements. An advisor has been assigned to call you to lock in our site-inspection slots.
                    </p>
                  </div>
                  <div className="bg-[#f8f9ff] text-xs font-mono p-4 rounded-lg border border-[#c5c6cd] inline-block uppercase">
                    CONFIRMATION ID: <span className="font-semibold text-[#00030c]">TCI-BOQ-{Math.floor(1000 + Math.random() * 9000)}</span>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setExported(false);
                        onClose();
                      }}
                      className="bg-[#00030c] hover:bg-[#101d33] border border-[#c5c6cd]/25 text-white text-xs font-semibold tracking-widest uppercase py-3.5 px-6 rounded-md cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="border-b border-[#c5c6cd]/30 pb-3">
                    <h3 className="text-base font-semibold text-[#00030c] flex items-center gap-1.5 uppercase">
                      <FileText className="h-4.5 w-4.5 text-[#00030c]" />
                      <span>Itemized Estimate Sheet</span>
                    </h3>
                    <p className="text-xs text-[#5a5f64] font-sans mt-0.5">Calculated based on G+{floors-1} floor layouts and {materialGrade} material selections.</p>
                  </div>

                  <div className="bg-[#f8f9ff] rounded-lg border border-[#c5c6cd] overflow-hidden divide-y divide-[#c5c6cd]/40 font-sans text-xs">
                    
                    <div className="p-4 flex justify-between items-center bg-gray-50 font-semibold text-[#00030c] uppercase">
                      <span>Service Sizing Selection:</span>
                      <span>{serviceType} | {floors} Floor{floors > 1 ? "s" : ""}</span>
                    </div>

                    <div className="p-4 flex justify-between items-center bg-white">
                      <span className="text-[#5a5f64]">Foundation and Ground Excavations:</span>
                      <span className="font-mono text-[#00030c]">{formatCurrency(breakdown.foundation)}</span>
                    </div>

                    <div className="p-4 flex justify-between items-center bg-white">
                      <span className="text-[#5a5f64]">Superstructure Concrete Slabs & Heavy Civil Walls:</span>
                      <span className="font-mono text-[#00030c]">{formatCurrency(breakdown.superstructure)}</span>
                    </div>

                    <div className="p-4 flex justify-between items-center bg-white">
                      <span className="text-[#5a5f64]">Finishes, Structural Joineries & Electric Grids:</span>
                      <span className="font-mono text-[#00030c]">{formatCurrency(breakdown.finishing)}</span>
                    </div>

                    <div className="p-4 flex justify-between items-center bg-white">
                      <span className="text-[#5a5f64]">Architectural Drafting, Layout Models & Site Supervision:</span>
                      <span className="font-mono text-[#00030c]">{formatCurrency(breakdown.consultancy)}</span>
                    </div>

                    <div className="p-5 flex justify-between items-center bg-[#00030c] text-white text-sm font-semibold border-t border-[#c5c6cd]">
                      <span>ESTIMATED GRAND TOTAL (INR):</span>
                      <span className="text-base font-mono">{formatCurrency(breakdown.total)}</span>
                    </div>

                  </div>

                  {/* Submission form */}
                  <form onSubmit={handleExport} className="border-t border-[#c5c6cd]/30 pt-5 space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#00030c]">Send estimate report to email</h4>
                      <p className="text-[11px] text-[#5a5f64] font-sans mt-0.5">We will email you a complete PDF report of this BOQ.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="clientName" className="text-[10px] font-semibold text-[#00030c] block uppercase">Your Name *</label>
                        <input
                          id="clientName"
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. Treyansh Kumar"
                          className="w-full text-xs p-3.5 border border-[#c5c6cd] rounded-md focus:outline-none focus:border-[#00030c] bg-white text-[#00030c]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="clientPhone" className="text-[10px] font-semibold text-[#00030c] block uppercase">Mobile No *</label>
                        <input
                          id="clientPhone"
                          type="text"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="e.g. +91 98124 56789"
                          className="w-full text-xs p-3.5 border border-[#c5c6cd] rounded-md focus:outline-none focus:border-[#00030c] bg-white text-[#00030c]"
                        />
                      </div>
                    </div>

                    <button
                       type="submit"
                      className="w-full bg-[#00030c] hover:bg-[#101d33] border border-[#c5c6cd]/25 text-white text-xs font-semibold tracking-widest uppercase py-4 px-6 rounded-md transition-colors cursor-pointer"
                    >
                      Export PDF & Book Free Site Inspection
                    </button>
                  </form>
                </>
              )}

            </div>
          )}

        </div>

        {/* Footer controls */}
        {!exported && (
          <div className="bg-[#f8f9ff] border-t border-[#c5c6cd] px-6 py-4 flex items-center justify-between">
            {step > EstimatorStep.SERVICE_TYPE ? (
              <button
                type="button"
                onClick={handleBack}
                className="bg-white border border-[#c5c6cd] text-[#5a5f64] hover:bg-gray-150 text-[11px] font-semibold uppercase tracking-wider px-5 py-2.5 rounded-md transition-colors cursor-pointer"
              >
                Back Left
              </button>
            ) : (
              <span className="text-[10px] text-[#5a5f64] font-mono tracking-tight uppercase">Step {step} of 4</span>
            )}

            {step < EstimatorStep.SUMMARY ? (
              <button
                type="button"
                onClick={handleNext}
                className="bg-[#00030c] hover:bg-[#101d33] border border-[#c5c6cd]/25 text-white text-[11px] font-semibold uppercase tracking-wider px-6 py-2.5 rounded-md transition-all cursor-pointer ml-auto"
              >
                Proceed Next
              </button>
            ) : null}
          </div>
        )}

      </div>
    </div>
  );
}
