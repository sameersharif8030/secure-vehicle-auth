import { AlertTriangle, Lightbulb, Sparkles, Building2, Rocket } from 'lucide-react';

export const summaryItems = [
  {
    icon: AlertTriangle,
    title: 'Problem',
    content: 'Traditional vehicle security relies on single-point key/fob authentication that can be stolen, duplicated, or bypassed. There is zero verification of who is actually driving the vehicle after initial access, creating critical security blind spots.',
    color: 'from-red-500 to-rose-600',
  },
  {
    icon: Lightbulb,
    title: 'Solution',
    content: 'A multi-factor biometric authentication system combining driving licence verification, fingerprint scanning, and AI-powered face recognition — with continuous random-interval identity checks throughout every journey.',
    color: 'from-sky-500 to-cyan-600',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    content: 'Industry-first continuous driver verification using randomized face checks, edge-computed AI running on affordable hardware, and a complete offline-capable authentication pipeline with real-time cloud sync.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Building2,
    title: 'Applications',
    content: 'Personal vehicle security, commercial fleet management, ride-sharing driver verification, rental car authentication, government & military vehicle access control, and insurance risk reduction.',
    color: 'from-emerald-500 to-green-600',
  },
  {
    icon: Rocket,
    title: 'Expected Impact',
    content: 'Up to 95% reduction in unauthorized vehicle use, real-time theft prevention, complete driver accountability, enhanced fleet compliance, and a new standard for vehicle security in the connected world.',
    color: 'from-amber-500 to-orange-600',
  },
];
