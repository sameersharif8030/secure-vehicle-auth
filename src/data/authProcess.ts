import { Power, CreditCard, CheckCircle, Fingerprint, ScanFace, Zap, Timer, Eye, HelpCircle, ShieldCheck } from 'lucide-react';

export const authSteps = [
  { icon: Power, label: 'Vehicle ON', desc: 'Driver starts the vehicle system', status: 'start' },
  { icon: CreditCard, label: 'Insert Licence', desc: 'Place licence on QR/NFC reader', status: 'process' },
  { icon: CheckCircle, label: 'Verify Licence', desc: 'Validate licence authenticity & data', status: 'process' },
  { icon: Fingerprint, label: 'Fingerprint Scan', desc: 'Biometric fingerprint verification', status: 'process' },
  { icon: ScanFace, label: 'Face Recognition', desc: 'AI face match against profile', status: 'process' },
  { icon: Zap, label: 'Enable Ignition', desc: 'Authentication passed — engine starts', status: 'success' },
  { icon: Timer, label: 'Random Timer', desc: '5–20 minute random interval starts', status: 'process' },
  { icon: Eye, label: 'Continuous Face Verify', desc: 'Camera re-verifies driver identity', status: 'verify' },
  { icon: HelpCircle, label: 'Driver Match?', desc: 'Compare against authenticated profile', status: 'decision' },
  { icon: ShieldCheck, label: 'Continue or Alert', desc: 'Match → continue | No match → alert', status: 'end' },
];

export const statusColors: Record<string, string> = {
  start: 'border-emerald-500/30 bg-emerald-500/10',
  process: 'border-sky-500/30 bg-sky-500/10',
  success: 'border-green-500/30 bg-green-500/10',
  verify: 'border-amber-500/30 bg-amber-500/10',
  decision: 'border-purple-500/30 bg-purple-500/10',
  end: 'border-cyan-500/30 bg-cyan-500/10',
};

export const dotColors: Record<string, string> = {
  start: 'bg-emerald-500',
  process: 'bg-sky-500',
  success: 'bg-green-500',
  verify: 'bg-amber-500',
  decision: 'bg-purple-500',
  end: 'bg-cyan-500',
};
