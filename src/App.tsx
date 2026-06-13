/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ActiveTab, Project } from "./types";
import Navbar from "./components/Navbar";
import ProjectDetailModal from "./components/ProjectDetailModal";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import AboutView from "./components/AboutView";
import ProcessView from "./components/ProcessView";
import ServicesView from "./components/ServicesView";
import ContactView from "./components/ContactView";
import QuoteModal from "./components/QuoteModal";
import SchemaMarkup from "./components/SchemaMarkup";
import { Sparkles, X, RefreshCw, Phone, Mail, MapPin } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(ActiveTab.HOME);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteServiceType, setQuoteServiceType] = useState<string | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Sync title for SEO simulation and tab changes
  useEffect(() => {
    const brandName = "ARCHISTRUCT — Treyansh Construction & Interior";
    switch (activeTab) {
      case ActiveTab.HOME:
        document.title = `${brandName} | Modern Architectural Clarity`;
        break;
      case ActiveTab.ABOUT:
        document.title = `About Us | ${brandName}`;
        break;
      case ActiveTab.SERVICES:
        document.title = `Our Key Disciplines | ${brandName}`;
        break;
      case ActiveTab.PROCESS:
        document.title = `Our Structured Process | ${brandName}`;
        break;
      case ActiveTab.CONTACT:
        document.title = `Contact Our Advisors | ${brandName}`;
        break;
      default:
        document.title = brandName;
    }
  }, [activeTab]);

  const handleOpenQuote = (serviceType?: string) => {
    setQuoteServiceType(serviceType);
    setIsQuoteOpen(true);
  };

  const handleCloseQuote = () => {
    setIsQuoteOpen(false);
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case ActiveTab.HOME:
        return (
          <HomeView 
            onNavigate={(tab) => setActiveTab(tab)} 
            onOpenQuote={handleOpenQuote} 
            onSelectProject={setSelectedProject}
          />
        );
      case ActiveTab.ABOUT:
        return (
          <AboutView 
            onNavigate={(tab) => setActiveTab(tab)} 
            onOpenQuote={handleOpenQuote} 
          />
        );
      case ActiveTab.SERVICES:
        return <ServicesView />;
      case ActiveTab.PROCESS:
        return <ProcessView />;
      case ActiveTab.CONTACT:
        return <ContactView />;
      default:
        return (
          <HomeView 
            onNavigate={(tab) => setActiveTab(tab)} 
            onOpenQuote={handleOpenQuote} 
            onSelectProject={setSelectedProject}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f9ff] text-[#121c28] selection:bg-blue-600 selection:text-white antialiased">
      <SchemaMarkup activeTab={activeTab} />
      
      {/* 1. Global Informational Header Contact Bar */}
      <div id="global-alert-ticker" className="bg-[#00030c] text-white py-2 relative z-50 border-b border-[#b89047]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-medium tracking-wide">
          {/* Left: Mobile & Email */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <a href="tel:+918853920088" className="flex items-center gap-1.5 hover:text-[#b89047] transition-colors">
              <Phone className="h-3.5 w-3.5 text-[#b89047]" />
              <span>+91 8853920088</span>
            </a>
            <span className="hidden sm:inline text-white/20">|</span>
            <a href="mailto:info@treyanshconstruction.com" className="flex items-center gap-1.5 hover:text-[#b89047] transition-colors">
              <Mail className="h-3.5 w-3.5 text-[#b89047]" />
              <span>info@treyanshconstruction.com</span>
            </a>
          </div>
          {/* Right: Address */}
          <div className="flex items-center gap-1.5 text-center sm:text-right text-gray-300">
            <MapPin className="h-3.5 w-3.5 text-[#b89047] flex-shrink-0" />
            <span className="truncate max-w-[280px] sm:max-w-none">Vrindavan Yojana, Lucknow, Uttar Pradesh</span>
          </div>
        </div>
      </div>

      {/* 2. Persistent Navigation Header Block */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenQuote={handleOpenQuote} 
      />

      {/* 3. Render and animate selected View */}
      <main id="app-view-outlet" className="flex-grow">
        <div className="animate-fade-in-up">
          {renderActiveView()}
        </div>
      </main>

      {/* 4. Active Interactive Quote Calculator Drawer */}
      <QuoteModal 
        isOpen={isQuoteOpen} 
        onClose={handleCloseQuote} 
        initialServiceType={quoteServiceType}
      />

      {/* 4.5. Root Level Project Detail Pop-up */}
      {selectedProject && (
        <ProjectDetailModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
          onOpenQuote={handleOpenQuote} 
        />
      )}

      {/* 5. Clean Structured Footer */}
      <Footer 
        setActiveTab={setActiveTab} 
        onOpenQuote={handleOpenQuote} 
      />

    </div>
  );
}
