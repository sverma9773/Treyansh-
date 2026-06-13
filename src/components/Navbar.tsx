/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ActiveTab } from "../types";
import { Menu, X, HardHat } from "lucide-react";
import TreyanshLogo from "./TreyanshLogo";

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenQuote: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenQuote }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", tab: ActiveTab.HOME },
    { label: "About us", tab: ActiveTab.ABOUT },
    { label: "Services", tab: ActiveTab.SERVICES },
    { label: "Our process", tab: ActiveTab.PROCESS },
    { label: "Contact", tab: ActiveTab.CONTACT },
  ];

  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header 
      id="main-app-header" 
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#b89047]/10 transition-all shadow-[0_1px_10px_rgba(12,29,46,0.02)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Subtitle */}
          <div 
            id="nav-logo-container"
            onClick={() => handleTabClick(ActiveTab.HOME)} 
            className="flex items-center cursor-pointer group py-2"
          >
            <TreyanshLogo className="h-10 sm:h-11 transition-opacity duration-200 hover:opacity-90" />
          </div>

          {/* Desktop Nav Items */}
          <nav id="desktop-navigation" className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                id={`nav-link-${item.tab}`}
                key={item.tab}
                onClick={() => handleTabClick(item.tab)}
                className={`text-[14px] font-medium transition-all duration-250 cursor-pointer py-1.5 border-b-2 relative ${
                  activeTab === item.tab
                    ? "text-[#b89047] border-[#b89047] font-semibold"
                    : "text-[#0c1d2e] border-transparent hover:text-[#b89047] hover:border-[#b89047]/30"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Quote Button (Desktop) */}
          <div className="hidden md:flex items-center">
            <button
              id="cta-get-quote-desktop"
              onClick={onOpenQuote}
              className="flex items-center gap-1.5 bg-[#0c1d2e] hover:bg-[#b89047] text-white px-5 py-2.5 rounded-md text-[13px] font-medium transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md"
            >
              <HardHat className="h-3.5 w-3.5" />
              Get a quote
            </button>
          </div>

          {/* Mobile hamburger icon */}
          <div className="flex md:hidden items-center">
            <button
              id="btn-mobile-menu"
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#0c1d2e] hover:text-[#b89047] focus:outline-none p-2 rounded-md"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-navigation-dropdown" className="md:hidden bg-white/98 backdrop-blur-md border-b border-[#b89047]/10 animate-fade-in-up">
          <div className="px-5 pt-2 pb-6 space-y-1">
            {navItems.map((item) => (
              <button
                id={`mobile-nav-link-${item.tab}`}
                key={item.tab}
                onClick={() => handleTabClick(item.tab)}
                className={`block w-full text-left px-4 py-3 rounded-md text-[14px] font-medium transition-colors ${
                  activeTab === item.tab
                    ? "bg-[#b89047]/8 text-[#b89047] font-semibold"
                    : "text-[#0c1d2e] hover:bg-gray-50 hover:text-[#b89047]"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 px-1">
              <button
                id="cta-get-quote-mobile"
                onClick={() => {
                   setIsOpen(false);
                   onOpenQuote();
                }}
                className="flex items-center justify-center gap-2 w-full bg-[#0c1d2e] text-white px-4 py-3.5 rounded-md text-[14px] font-medium transition-colors hover:bg-[#b89047] cursor-pointer"
              >
                <HardHat className="h-4 w-4" />
                Get a quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
