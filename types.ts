import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ProductItem {
  id: number;
  name: string;
  price: number;
  volume: string;
  image: string;
}

export interface EventItem {
  id: number;
  title: string;
  description: string;
}