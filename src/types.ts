/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageType = 'home' | 'about' | 'services';

export interface ServicePackage {
  id: string;
  name: string;
  price: number;
  period: 'month' | 'year';
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  details?: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatarUrl: string;
}

export interface TrackedOrder {
  orderId: string;
  customerName: string;
  packageName: string;
  status: 'ordered' | 'pickup' | 'washing' | 'drying' | 'folded' | 'delivery' | 'completed';
  timestamp: string;
  address: string;
  weight: number; // in kg
}
