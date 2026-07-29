import { AlertTriangle, Fingerprint, UserX, RefreshCw, ShieldCheck } from 'lucide-react';

export const notifications = [
  {
    icon: AlertTriangle,
    title: 'Unknown Driver Detected',
    message: 'Face recognition failed to match any authorized driver profile. Vehicle: MH-02-AB-1234',
    time: '2 min ago',
    type: 'danger',
    color: 'bg-red-500',
  },
  {
    icon: Fingerprint,
    title: 'Fingerprint Failed',
    message: 'Fingerprint authentication failed after 3 attempts. Ignition locked for 60 seconds.',
    time: '5 min ago',
    type: 'warning',
    color: 'bg-amber-500',
  },
  {
    icon: UserX,
    title: 'Driver Changed',
    message: 'Continuous verification detected a different driver. Alert sent to vehicle owner.',
    time: '12 min ago',
    type: 'danger',
    color: 'bg-rose-500',
  },
  {
    icon: RefreshCw,
    title: 'Vehicle Restarted',
    message: 'Vehicle ignition cycled. Re-authentication required for all factors.',
    time: '18 min ago',
    type: 'info',
    color: 'bg-sky-500',
  },
  {
    icon: ShieldCheck,
    title: 'Authentication Successful',
    message: 'All 3 factors verified. Driver: Rahul Sharma. Ignition enabled.',
    time: '25 min ago',
    type: 'success',
    color: 'bg-emerald-500',
  },
];

export const notificationInfoCards = [
  { title: 'Instant Alerts', desc: 'Receive notifications within seconds of any authentication event or security breach attempt.' },
  { title: 'Rich Details', desc: 'Every notification includes timestamp, vehicle ID, driver info, and recommended actions.' },
  { title: 'Multi-Channel', desc: 'Alerts delivered via push notification, SMS, and email for maximum reach and reliability.' },
  { title: 'Smart Filtering', desc: 'Customize notification preferences to receive only the alerts that matter most to you.' },
];
