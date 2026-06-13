/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { ActiveTab } from "../types";

interface SchemaMarkupProps {
  activeTab: ActiveTab;
}

export default function SchemaMarkup({ activeTab }: SchemaMarkupProps) {
  useEffect(() => {
    // Select or create the script tag in document.head
    let element = document.getElementById("schema-ld-json") as HTMLScriptElement;
    if (!element) {
      element = document.createElement("script");
      element.id = "schema-ld-json";
      element.type = "application/ld+json";
      document.head.appendChild(element);
    }

    // Prepare Schema Payload objects depending on the active tab/screen
    let schemaPayload: any = {};

    switch (activeTab) {
      case ActiveTab.HOME:
        schemaPayload = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": "https://treyanshconstruction.com/#website",
              "url": "https://treyanshconstruction.com",
              "name": "ARCHISTRUCT — Treyansh Construction & Interior",
              "description": "Architectural clarity and engineered trust in real estate. Redefining modern India through meticulous design and absolute transparency.",
              "publisher": {
                "@id": "https://treyanshconstruction.com/#organization"
              }
            },
            {
              "@type": "GeneralContractor",
              "@id": "https://treyanshconstruction.com/#organization",
              "name": "Treyansh Construction & Interior",
              "url": "https://treyanshconstruction.com",
              "logo": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80",
              "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
              "telephone": "+91 8853920088",
              "email": "info@treyanshconstruction.com",
              "priceRange": "$$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Vrindavan Yojana",
                "addressLocality": "Lucknow",
                "addressRegion": "Uttar Pradesh",
                "postalCode": "226025",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "26.8467",
                "longitude": "80.9462"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "09:00",
                "closes": "19:00"
              },
              "sameAs": [
                "https://www.instagram.com/treyanshconstruction",
                "https://www.linkedin.com/company/treyanshconstruction"
              ]
            }
          ]
        };
        break;

      case ActiveTab.ABOUT:
        schemaPayload = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": "https://treyanshconstruction.com/about/#webpage",
              "url": "https://treyanshconstruction.com/about",
              "name": "About Us | ARCHISTRUCT — Treyansh Construction & Interior",
              "description": "Learn about the Genesis, Vision, Mission, and leadership values of Treyansh Construction & Interior. Blending civil engineering with refined aesthetics.",
              "isPartOf": {
                "@type": "WebSite",
                "url": "https://treyanshconstruction.com",
                "name": "ARCHISTRUCT"
              }
            },
            {
              "@type": "Organization",
              "@id": "https://treyanshconstruction.com/#organization",
              "name": "Treyansh Construction & Interior",
              "description": "Pioneering space-first philosophies across premium townships, custom villas, retail spaces, and modular tech offices.",
              "foundingDate": "2014",
              "logo": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80",
              "knowsAbout": [
                "Civil Engineering",
                "Interior Architecture",
                "Turnkey Construction Management",
                "Teak Wooden Joinery",
                "Earthquake Resilient Structures"
              ],
              "award": "ISO 9001 Certified Quality Excellence"
            }
          ]
        };
        break;

      case ActiveTab.SERVICES:
        schemaPayload = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": "https://treyanshconstruction.com/services/#webpage",
              "url": "https://treyanshconstruction.com/services",
              "name": "Our Key Disciplines | Treyansh Construction & Interior",
              "description": "Explore our design-to-handover architectural advisories, engineering schemas, civil development, and tailored luxury interior build services."
            },
            {
              "@type": "Service",
              "name": "Bespoke Architectural Design",
              "description": "Creative spatial schemas mapping ultimate ventilation, pristine light entry, and breathtaking geometry.",
              "provider": {
                "@type": "GeneralContractor",
                "name": "Treyansh Construction & Interior"
              },
              "offers": {
                "@type": "Offer",
                "description": "2D blueprints, structural details, complete 3D interactive renders, solar analysis, and spatial planning."
              }
            },
            {
              "@type": "Service",
              "name": "Civil & Structural Engineering",
              "description": "Turnkey heavy civil structures, earthquake-resilient foundations, and monolithic frame casting utilizing Tata Tiscon Fe 550D TMT reinforcement steel and OPC Grade 53 cement.",
              "provider": {
                "@type": "GeneralContractor",
                "name": "Treyansh Construction & Interior"
              },
              "offers": {
                "@type": "Offer",
                "description": "Seismic zone civil casting, structural beam reinforcement, high-strength concrete Block checks."
              }
            },
            {
              "@type": "Service",
              "name": "Luxury Interior Architecture",
              "description": "Turnkey inner lifestyle overhauls mapping fluted teak woodwork, customized Italian marble flooring, and ambient concealed magnetic track luminaires.",
              "provider": {
                "@type": "GeneralContractor",
                "name": "Treyansh Construction & Interior"
              },
              "offers": {
                "@type": "Offer",
                "description": "Custom cabinetry finish, joinery, marble terrazzo micro-concrete cladding, and ambient lighting."
              }
            },
            {
              "@type": "Service",
              "name": "Bespoke Renovations & Retrofits",
              "description": "Transform regional, ancestral, or physically weathered structural systems. Heavy civil columns jacketing, open partition demolitions, plumbing and HVAC grids updates.",
              "provider": {
                "@type": "GeneralContractor",
                "name": "Treyansh Construction & Interior"
              },
              "offers": {
                "@type": "Offer",
                "description": "Polymer concrete column enhancement, open-plan structural adjustments, and total infrastructure restoration."
              }
            }
          ]
        };
        break;

      case ActiveTab.PROCESS:
        schemaPayload = {
          "@context": "https://schema.org",
          "@type": "HowTo",
          "@id": "https://treyanshconstruction.com/process/#howto",
          "name": "Treyansh Turnkey Construction & Architectural Delivery Process",
          "description": "A meticulous six-stage methodology ensuring absolute transparency, lab-certified materials, and state-of-the-art structural handovers.",
          "totalTime": "P180D", // Indicative standard 180 days project timeline
          "step": [
            {
              "@type": "HowToStep",
              "name": "Initial Consultation & Feasibility Studies",
              "text": "Open dialogue to map architectural aspirations budget thresholds, and baseline zoning compliance reviews in Haryana or NCR.",
              "url": "https://treyanshconstruction.com/process/#step1",
              "itemListElement": [
                {
                  "@type": "HowToDirection",
                  "text": "Analyze client requirements and coordinate spatial baseline parameters."
                }
              ]
            },
            {
              "@type": "HowToStep",
              "name": "Planning & Precise Design Synthesis",
              "text": "Designers craft 2D floor cross-sections, premium structural blueprints, and photorealistic 3D virtual simulation files.",
              "url": "https://treyanshconstruction.com/process/#step2",
              "itemListElement": [
                {
                  "@type": "HowToDirection",
                  "text": "Construct comprehensive architectural layout plans with full environmental ventilation mappings."
                }
              ]
            },
            {
              "@type": "HowToStep",
              "name": "Cost Estimation & Detailed BOQ",
              "text": "Formulate a dynamic digital itemized Bill of Quantities, specifying exact steel reinforcement weights, cement bags, and lumber rates.",
              "url": "https://treyanshconstruction.com/process/#step3",
              "itemListElement": [
                {
                  "@type": "HowToDirection",
                  "text": "Lock in comprehensive material specifications to eliminate hidden overhead fees."
                }
              ]
            },
            {
              "@type": "HowToStep",
              "name": "Meticulous On-Site Civil Execution",
              "text": "Excavation, foundation pouring, column jacketing, and concrete frame casting guided by certified civil coordinators.",
              "url": "https://treyanshconstruction.com/process/#step4",
              "itemListElement": [
                {
                  "@type": "HowToDirection",
                  "text": "Execute steel structure reinforcement matching Indian civil safety tolerances."
                }
              ]
            },
            {
              "@type": "HowToStep",
              "name": "Rigorous 142-Point Quality Inspection",
              "text": "Comprehensive checks on concrete compression tests, laser leveling alignment, and pressure pipeline water seals.",
              "url": "https://treyanshconstruction.com/process/#step5",
              "itemListElement": [
                {
                  "@type": "HowToDirection",
                  "text": "Submit structural core test slabs to independent labs to guarantee zero defect thresholds."
                }
              ]
            },
            {
              "@type": "HowToStep",
              "name": "Flawless Handover & Warranty Binder Delivery",
              "text": "Deep vacuum cleaning, electrical fine-tuning, walkthrough review, and delivery of certified warranty documents.",
              "url": "https://treyanshconstruction.com/process/#step6",
              "itemListElement": [
                {
                  "@type": "HowToDirection",
                  "text": "Deliver full as-built blueprint packages to ensure owner structural knowledge."
                }
              ]
            }
          ]
        };
        break;

      case ActiveTab.CONTACT:
        schemaPayload = {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": "https://treyanshconstruction.com/contact/#webpage",
          "url": "https://treyanshconstruction.com/contact",
          "name": "Contact Our Advisors | Treyansh Construction & Interior",
          "description": "Request free dynamic digital site estimation or book a face-to-face meeting at our Vrindavan Yojana Lucknow Corporate HQ.",
          "mainEntity": {
            "@type": "GeneralContractor",
            "name": "Treyansh Construction & Interior",
            "telephone": "+91 8853920088",
            "email": "info@treyanshconstruction.com",
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": "+91 8853920088",
                "contactType": "Senior Estimation & Sales Advisor",
                "areaServed": ["Lucknow", "Uttar Pradesh", "India"],
                "availableLanguage": ["English", "Hindi"]
              }
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Vrindavan Yojana",
              "addressLocality": "Lucknow",
              "addressRegion": "Uttar Pradesh",
              "postalCode": "226025",
              "addressCountry": "IN"
            }
          }
        };
        break;

      default:
        schemaPayload = {};
    }

    // Set JSON string payload
    element.innerHTML = JSON.stringify(schemaPayload, null, 2);

    // Clean up on unmount
    return () => {
      // We don't strictly have to remove it unless we want to avoid multiple tags,
      // but keeping it updated is sufficient.
    };
  }, [activeTab]);

  return null; // Component renders no visible UI, managing only the index HTML page head dynamically
}
