import React from 'react';
import { NavItem, StatItem, FeatureItem, ProductItem, EventItem } from './types';
import { Heart, Rocket, Wallet, Coffee, Zap, DollarSign, MapPin, Instagram, Phone } from 'lucide-react';

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Select', href: '#products' },
  { label: 'Shop', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS: StatItem[] = [
  { value: '9k', label: 'Premium Users' },
  { value: '2k', label: 'Happy Customer' },
  { value: '28', label: 'Awards Winning' },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 1,
    title: 'Tasty',
    description: 'We have the most delicious coffee made from selected beans.',
    icon: <Heart className="w-8 h-8 text-white fill-current" />,
  },
  {
    id: 2,
    title: 'Fast',
    description: 'Our cafe will serve you quickly so you are never late.',
    icon: <Rocket className="w-8 h-8 text-white fill-current" />,
  },
  {
    id: 3,
    title: 'Available',
    description: 'Cafe will serve at the most pleasant prices in the city.',
    icon: <Wallet className="w-8 h-8 text-white fill-current" />,
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 1,
    name: 'Java Chip',
    price: 6.50,
    volume: '450 ml',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80', // Frappe
  },
  {
    id: 2,
    name: 'Iced Latte',
    price: 5.45,
    volume: '350 ml',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80', // Iced Coffee Glass
  },
  {
    id: 3,
    name: 'Classic Hot',
    price: 4.25,
    volume: '330 ml',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80', // Classic Hot Latte Art
  },
];

export const EVENTS: EventItem[] = [
  { id: 1, title: 'Two coffee for 1 price', description: 'Every Monday morning happy hours.' },
  { id: 2, title: 'Kitchen tour', description: 'See how we roast our beans.' },
  { id: 3, title: 'Free coffee for 3', description: 'Buy 3 get 1 free on weekends.' },
  { id: 4, title: 'Our Instagram', description: 'Follow us for daily updates and promos.' },
];