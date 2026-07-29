import { CreditCard, Fingerprint, ScanFace, Eye, Bell, MapPin, FileText, ShieldAlert, Cloud, WifiOff, Brain, LayoutDashboard } from 'lucide-react';

export const features = [
  { icon: CreditCard, name: 'Licence Verification', desc: 'Instant QR/NFC licence scanning with validity and authenticity checks against stored profiles.', color: 'from-blue-500 to-blue-600' },
  { icon: Fingerprint, name: 'Fingerprint Authentication', desc: 'High-precision biometric fingerprint matching with anti-spoofing and liveness detection.', color: 'from-sky-500 to-sky-600' },
  { icon: ScanFace, name: 'Face Recognition', desc: 'AI-powered facial recognition using TensorFlow Lite for real-time driver identification.', color: 'from-cyan-500 to-cyan-600' },
  { icon: Eye, name: 'Continuous Driver Monitoring', desc: 'Random-interval face verification ensures the authenticated driver remains behind the wheel.', color: 'from-teal-500 to-teal-600' },
  { icon: Bell, name: 'Owner Notifications', desc: 'Instant push notifications to vehicle owner on any authentication failure or suspicious activity.', color: 'from-amber-500 to-amber-600' },
  { icon: MapPin, name: 'GPS Tracking', desc: 'Real-time vehicle location tracking with geofencing alerts and route history logging.', color: 'from-green-500 to-green-600' },
  { icon: FileText, name: 'Event Logging', desc: 'Comprehensive timestamped logs of all authentication events, alerts, and system activities.', color: 'from-indigo-500 to-indigo-600' },
  { icon: ShieldAlert, name: 'Emergency Override', desc: 'Secure master override for authorized personnel in emergency situations with full audit trail.', color: 'from-red-500 to-red-600' },
  { icon: Cloud, name: 'Cloud Ready', desc: 'Optional cloud connectivity for fleet management, remote monitoring, and data backup.', color: 'from-violet-500 to-violet-600' },
  { icon: WifiOff, name: 'Offline Operation', desc: 'Full authentication capability without internet using on-device AI models and local storage.', color: 'from-slate-500 to-slate-600' },
  { icon: Brain, name: 'AI Recognition', desc: 'Deep learning models optimized for edge deployment with 95%+ accuracy in varying conditions.', color: 'from-purple-500 to-purple-600' },
  { icon: LayoutDashboard, name: 'Dashboard Monitoring', desc: 'Real-time web dashboard for fleet managers to monitor all vehicles and driver activities.', color: 'from-rose-500 to-rose-600' },
];
