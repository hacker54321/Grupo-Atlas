/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: 'steel' | 'cement' | 'pipes' | 'coatings' | 'tools';
  categoryLabel: string;
  description: string;
  longDescription: string;
  image: string;
  unit: string;
  weight: string; // e.g. "40 kg", "12m", etc.
  specifications: { label: string; value: string }[];
  certified: boolean;
  certificationName?: string;
  priceEstimate?: string; // Estimated range or indicator
}

export interface Brand {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  year: string;
  image: string;
  description: string;
  materialsSupplied: string[];
  stats: { label: string; value: string }[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
  badge: string;
}
