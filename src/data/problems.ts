import { CarFront, UserX, ShieldAlert, Eye, Building2 } from 'lucide-react';

export const problems = [
  {
    icon: CarFront,
    title: 'Unauthorized Vehicle Access',
    description: 'Traditional key-based systems can be easily bypassed through key duplication, relay attacks, or simple theft, leaving vehicles vulnerable to unauthorized use.',
    color: 'from-red-500 to-orange-500',
    stat: '1M+',
    statLabel: 'vehicles stolen yearly'
  },
  {
    icon: UserX,
    title: 'Driver Swapping',
    description: 'After initial authentication, there is no mechanism to verify that the same authorized driver remains behind the wheel throughout the journey.',
    color: 'from-amber-500 to-yellow-500',
    stat: '40%',
    statLabel: 'fleet violations'
  },
  {
    icon: ShieldAlert,
    title: 'Vehicle Theft',
    description: 'Sophisticated vehicle theft rings exploit single-point authentication failures. Once bypassed, the vehicle has zero resistance to unauthorized operation.',
    color: 'from-rose-500 to-pink-500',
    stat: '$6B',
    statLabel: 'annual losses'
  },
  {
    icon: Eye,
    title: 'No Continuous Verification',
    description: 'Current systems authenticate only at ignition. They cannot detect if the driver changes mid-journey, creating a critical blind spot in vehicle security.',
    color: 'from-purple-500 to-violet-500',
    stat: '0%',
    statLabel: 'mid-trip verification'
  },
  {
    icon: Building2,
    title: 'Fleet Security Issues',
    description: 'Fleet operators lack real-time driver verification, making it impossible to ensure only authorized personnel operate company vehicles across large fleets.',
    color: 'from-blue-500 to-indigo-500',
    stat: '65%',
    statLabel: 'fleets unprotected'
  },
];
