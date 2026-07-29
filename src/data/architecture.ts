import { User, CreditCard, Fingerprint, Cpu, Camera, ShieldCheck, Zap, Car, MapPin, Cloud, LayoutDashboard, Bell } from 'lucide-react';

export const mainFlow = [
  { icon: User, label: 'Driver', color: 'bg-slate-600' },
  { icon: CreditCard, label: 'Licence Reader', color: 'bg-blue-600' },
  { icon: Fingerprint, label: 'Fingerprint Sensor', color: 'bg-sky-600' },
  { icon: Cpu, label: 'ESP32 / Raspberry Pi', color: 'bg-cyan-600' },
  { icon: Camera, label: 'Face Recognition Camera', color: 'bg-teal-600' },
  { icon: ShieldCheck, label: 'Authentication Engine', color: 'bg-emerald-600' },
  { icon: Zap, label: 'Ignition Relay', color: 'bg-green-600' },
  { icon: Car, label: 'Vehicle', color: 'bg-lime-600' },
];

export const sideModules = [
  { icon: MapPin, label: 'GPS Module', color: 'bg-amber-600' },
  { icon: Cloud, label: 'Cloud Server', color: 'bg-violet-600' },
  { icon: LayoutDashboard, label: 'Dashboard', color: 'bg-purple-600' },
  { icon: Bell, label: 'Owner Notifications', color: 'bg-rose-600' },
];
