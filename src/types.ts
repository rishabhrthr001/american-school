/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Destination {
  id: string;
  title: string;
  subtitle: string;
  images: string[];
  tags: string[];
  duration: string;
  price: number;
  rating: number;
  description: string;
  highlights: string[];
}

export interface TimelineItem {
  id: string;
  title: string;
  date: string;
  duration: string;
  price: number;
  seatsLeft: number;
  totalSeats: number;
  description: string;
  type: 'expedition' | 'camp' | 'party' | 'event';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'safety' | 'trips' | 'booking' | 'general';
}

export interface Testimonial {
  id: string;
  author: string;
  relation: string;
  content: string;
  stars: number;
  trip: string;
  avatar: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  detail: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
