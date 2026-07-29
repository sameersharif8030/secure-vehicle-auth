import { Cpu, Camera, Fingerprint, CreditCard, MapPin, Zap, Monitor, Wifi } from 'lucide-react';

export const hardware = [
  {
    icon: Cpu,
    name: 'ESP32 / Raspberry Pi',
    purpose: 'Central processing unit for authentication logic, sensor data aggregation, and system control.',
    why: 'Dual-core processing, built-in WiFi/BLE, low power consumption, and extensive GPIO for sensor interfacing.',
    color: 'from-sky-500 to-blue-600',
  },
  {
    icon: Camera,
    name: 'ESP32-CAM',
    purpose: 'Captures driver facial images for real-time recognition and continuous identity verification.',
    why: 'Built-in camera with OV2640, WiFi streaming capability, compact form factor, cost-effective.',
    color: 'from-cyan-500 to-teal-600',
  },
  {
    icon: Fingerprint,
    name: 'Fingerprint Sensor (R307)',
    purpose: 'Captures and matches fingerprint biometrics as a secondary authentication factor.',
    why: 'High accuracy (FAR < 0.001%), onboard processing, UART interface, stores up to 1000 templates.',
    color: 'from-teal-500 to-emerald-600',
  },
  {
    icon: CreditCard,
    name: 'QR/NFC Licence Reader',
    purpose: 'Reads driver licence information via QR code scan or NFC tag for identity verification.',
    why: 'Instant data extraction, supports multiple licence formats, contactless operation, tamper detection.',
    color: 'from-emerald-500 to-green-600',
  },
  {
    icon: MapPin,
    name: 'GPS Module (NEO-6M)',
    purpose: 'Provides real-time vehicle location tracking and geofencing capabilities.',
    why: 'High sensitivity receiver, fast acquisition, low power consumption, proven reliability.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: Zap,
    name: 'Ignition Relay Module',
    purpose: 'Controls vehicle ignition circuit based on authentication status from the processing unit.',
    why: 'Fail-safe design, high-current switching, electromagnetic isolation, instant response time.',
    color: 'from-red-500 to-rose-600',
  },
  {
    icon: Monitor,
    name: 'OLED Display (0.96")',
    purpose: 'Shows authentication status, prompts, and system messages to the driver in real-time.',
    why: 'High contrast, low power, I2C interface, wide viewing angle, compact enough for dashboard mounting.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Wifi,
    name: 'WiFi Module',
    purpose: 'Enables cloud connectivity for data sync, remote monitoring, and OTA firmware updates.',
    why: 'Built into ESP32, supports 802.11 b/g/n, enables real-time dashboard and notification delivery.',
    color: 'from-blue-500 to-indigo-600',
  },
];
