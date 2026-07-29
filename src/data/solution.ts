import { CreditCard, Fingerprint, ScanFace, ShieldCheck, Zap, Eye, Bell } from 'lucide-react';

export const solutionSteps = [
  { icon: CreditCard, label: 'Driving Licence', desc: 'QR/NFC licence scan', color: 'from-blue-500 to-blue-600' },
  { icon: Fingerprint, label: 'Fingerprint', desc: 'Biometric fingerprint', color: 'from-sky-500 to-sky-600' },
  { icon: ScanFace, label: 'Face Recognition', desc: 'AI-powered face match', color: 'from-cyan-500 to-cyan-600' },
  { icon: ShieldCheck, label: 'Authentication', desc: 'Multi-factor verified', color: 'from-teal-500 to-teal-600' },
  { icon: Zap, label: 'Ignition Enabled', desc: 'Relay activates engine', color: 'from-emerald-500 to-emerald-600' },
  { icon: Eye, label: 'Continuous Verify', desc: 'Ongoing face checks', color: 'from-green-500 to-green-600' },
  { icon: Bell, label: 'Alerts & Logging', desc: 'Real-time notifications', color: 'from-lime-500 to-lime-600' },
];

export const solutionSummaryCards = [
  { title: 'Multi-Factor Auth', desc: 'Three-layer verification combining licence, fingerprint, and facial recognition for ironclad security.', num: '01' },
  { title: 'Real-Time Processing', desc: 'Edge computing on ESP32/Raspberry Pi enables sub-second authentication without cloud dependency.', num: '02' },
  { title: 'Continuous Monitoring', desc: 'Random interval face checks ensure the authenticated driver remains behind the wheel throughout the journey.', num: '03' },
];
