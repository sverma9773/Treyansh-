/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ActiveTab {
  HOME = "home",
  ABOUT = "about",
  SERVICES = "services",
  PROCESS = "process",
  CONTACT = "contact"
}

export interface Project {
  id: string;
  title: string;
  category: string;
  coverImage: string;
  location: string;
  year: string;
  area: string;
  description: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  iconName: string;
  features: string[];
  image: string;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  details: string[];
}
