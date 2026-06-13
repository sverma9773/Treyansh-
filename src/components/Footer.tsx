/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ActiveTab } from "../types";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram, ShieldCheck, ArrowUp } from "lucide-react";
import TreyanshLogo from "./TreyanshLogo";

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenQuote: () => void;
}

export default function Footer({ setActiveTab, onOpenQuote }: FooterProps) {
  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="main-app-footer" className="bg-white text-[#0c1d2e] border-t border-[#b89047]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Corporate Profile Column */}
          <div id="footer-col-about" className="flex flex-col space-y-4">
            <div className="flex items-center">
              <TreyanshLogo className="h-10" />
            </div>
            <p className="text-xs text-[#5a5f64] font-sans tracking-wide leading-relaxed">
              Treyansh Construction & Interior is India&apos;s premier boutique architecture and structural engineering consultancy, delivering meticulous space designs, rigid civil structures, and premium interior handshakes nationwide.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white border border-[#b89047]/20 hover:bg-[#0c1d2e] hover:text-white text-[#0c1d2e] rounded-md transition-colors cursor-pointer" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white border border-[#b89047]/20 hover:bg-[#0c1d2e] hover:text-white text-[#0c1d2e] rounded-md transition-colors cursor-pointer" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white border border-[#b89047]/20 hover:bg-[#0c1d2e] hover:text-white text-[#0c1d2e] rounded-md transition-colors cursor-pointer" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Directories */}
          <div id="footer-col-nav" className="flex flex-col space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0c1d2e] border-b border-[#b89047]/15 pb-1.5 w-full block font-sans">
              Company
            </span>
            <ul className="space-y-2 text-xs text-[#0c1d2e]/85">
              <li>
                <button onClick={() => handleTabClick(ActiveTab.HOME)} className="hover:text-[#b89047] hover:underline transition-all cursor-pointer text-left block">
                  Home Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick(ActiveTab.ABOUT)} className="hover:text-[#b89047] hover:underline transition-all cursor-pointer text-left block">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick(ActiveTab.SERVICES)} className="hover:text-[#b89047] hover:underline transition-all cursor-pointer text-left block">
                  Core Services
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick(ActiveTab.PROCESS)} className="hover:text-[#b89047] hover:underline transition-all cursor-pointer text-left block">
                  Our Structured Process
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick(ActiveTab.CONTACT)} className="hover:text-[#b89047] hover:underline transition-all cursor-pointer text-left block">
                  Contact Coordinates
                </button>
              </li>
            </ul>
          </div>

          {/* Client Resources Column */}
          <div id="footer-col-resources" className="flex flex-col space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0c1d2e] border-b border-[#b89047]/15 pb-1.5 w-full block font-sans">
              Resources
            </span>
            <ul className="space-y-2 text-xs text-[#0c1d2e]/85">
              <li>
                <button onClick={onOpenQuote} className="hover:text-[#b89047] hover:underline transition-all text-left flex items-center gap-1.5 cursor-pointer">
                  <span>Interactive Quote Tool</span>
                  <span className="bg-[#b89047] border border-transparent text-[9px] text-white font-bold px-1.5 py-0.5 rounded-md">FREE</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick(ActiveTab.SERVICES)} className="hover:text-[#b89047] hover:underline transition-all text-left cursor-pointer">
                  Material Standards Grade
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick(ActiveTab.PROCESS)} className="hover:text-[#b89047] hover:underline transition-all text-left cursor-pointer">
                  Turnkey Handover Checklists
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick(ActiveTab.CONTACT)} className="hover:text-[#b89047] hover:underline transition-all text-left cursor-pointer">
                  Schedule Free Site Audit
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Coordinates Column (Real Indian HQ Details) */}
          <div id="footer-col-contact" className="flex flex-col space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0c1d2e] border-b border-[#b89047]/15 pb-1.5 w-full block font-sans">
              Corporate Office
            </span>
            <ul className="space-y-3 text-xs text-[#5a5f64]">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mr-2.5 text-[#b89047] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Vrindavan Yojana,<br />
                  Lucknow,<br />
                  Uttar Pradesh, India
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2.5 text-[#b89047] flex-shrink-0" />
                <a href="tel:+918853920088" className="hover:text-[#b89047] transition-colors font-medium">
                  +91 8853920088
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2.5 text-[#b89047] flex-shrink-0" />
                <a href="mailto:info@treyanshconstruction.com" className="hover:text-[#b89047] transition-colors break-all font-medium">
                  info@treyanshconstruction.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider / Bottom Block */}
        <div className="border-t border-[#b89047]/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#5a5f64]">
          <div className="flex items-center space-x-1.5 mb-4 md:mb-0">
            <ShieldCheck className="h-4 w-4 text-[#b89047]" />
            <span>&copy; {new Date().getFullYear()} ARCHISTRUCT — Treyansh Construction & Interior. All rights reserved.</span>
          </div>
          <div className="flex items-center space-x-6">
            <button onClick={() => handleTabClick(ActiveTab.ABOUT)} className="hover:text-[#b89047] cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={() => handleTabClick(ActiveTab.ABOUT)} className="hover:text-[#b89047] cursor-pointer">
              Terms of Engagement
            </button>
            <button 
              onClick={handleScrollTop} 
              className="bg-[#0c1d2e] hover:bg-[#b89047] border border-[#b89047]/20 text-white p-2.5 rounded-md transition-all cursor-pointer shadow-sm hover:shadow-md"
              title="Back to Top"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
