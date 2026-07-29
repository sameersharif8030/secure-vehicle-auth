import { Wrench, Code, Eye, Brain, Server, Database, Layout, Globe } from 'lucide-react';

export const softwareStack = [
  {
    icon: Wrench,
    name: 'Arduino IDE',
    category: 'Firmware',
    description: 'Primary IDE for ESP32 microcontroller programming, sensor interfacing, and hardware control logic.',
    color: 'from-teal-500 to-teal-600',
  },
  {
    icon: Code,
    name: 'Python',
    category: 'Backend',
    description: 'Core language for authentication engine, face recognition processing, and server-side logic.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Eye,
    name: 'OpenCV',
    category: 'Computer Vision',
    description: 'Real-time face detection and image processing for driver identification and verification.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Brain,
    name: 'TensorFlow Lite',
    category: 'AI/ML',
    description: 'Optimized deep learning models for on-device face recognition running on edge hardware.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Server,
    name: 'FastAPI',
    category: 'API Framework',
    description: 'High-performance REST API for dashboard communication, data endpoints, and webhook notifications.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: Database,
    name: 'SQLite',
    category: 'Database',
    description: 'Lightweight embedded database for local event logging, driver profiles, and authentication history.',
    color: 'from-sky-500 to-sky-600',
  },
  {
    icon: Layout,
    name: 'React',
    category: 'Frontend',
    description: 'Modern component-based UI framework powering the real-time monitoring dashboard interface.',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: Globe,
    name: 'HTML / CSS / JS',
    category: 'Web',
    description: 'Foundation web technologies for responsive design, animations, and cross-browser compatibility.',
    color: 'from-violet-500 to-violet-600',
  },
];
