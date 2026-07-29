import { Target, Zap, Layers, Clock, FileText, WifiOff } from 'lucide-react';

export const stats = [
  { icon: Target, value: 95, suffix: '%+', label: 'Authentication Accuracy', desc: 'Face recognition accuracy in varied conditions', color: 'from-sky-500 to-cyan-500' },
  { icon: Zap, value: 10, suffix: ' sec', prefix: '<', label: 'Verification Time', desc: 'Complete 3-factor authentication under 10 seconds', color: 'from-amber-500 to-orange-500' },
  { icon: Layers, value: 3, suffix: '', label: 'Authentication Factors', desc: 'Licence + Fingerprint + Face Recognition', color: 'from-emerald-500 to-green-500' },
  { icon: Clock, value: 24, suffix: '/7', label: 'Continuous Monitoring', desc: 'Non-stop driver verification while vehicle operates', color: 'from-violet-500 to-purple-500' },
  { icon: FileText, value: 100, suffix: '%', label: 'Event Logging', desc: 'Every authentication event recorded and timestamped', color: 'from-blue-500 to-indigo-500' },
  { icon: WifiOff, value: 100, suffix: '%', prefix: '', label: 'Offline Capable', desc: 'Full functionality without internet connectivity', color: 'from-teal-500 to-teal-600' },
];
