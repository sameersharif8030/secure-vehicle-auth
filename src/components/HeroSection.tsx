import { Shield, Fingerprint, ScanFace, Lock, ChevronDown, Users } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-vehicle.jpg"
          alt="Smart Vehicle"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/80 via-gray-950/90 to-gray-950" />
        <div className="absolute inset-0 grid-pattern" />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-[slide-up_0.8s_ease]">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium text-slate-300 tracking-wide">Hackathon Project 2025</span>
        </div>

        {/* Main title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight animate-[slide-up_0.8s_ease_0.1s_both]">
          <span className="text-white">Secure Vehicle</span>
          <br />
          <span className="gradient-text">Driver Authentication</span>
          <br />
          <span className="text-white">&</span>{' '}
          <span className="gradient-text">Identity Verification</span>
        </h1>

        {/* Tagline */}
        <div className="flex items-center justify-center gap-3 mb-8 animate-[slide-up_0.8s_ease_0.2s_both]">
          <span className="flex items-center gap-1.5 text-sky-400 text-sm font-semibold">
            <Shield className="w-4 h-4" /> Secure
          </span>
          <span className="text-slate-600">•</span>
          <span className="flex items-center gap-1.5 text-cyan-400 text-sm font-semibold">
            <Fingerprint className="w-4 h-4" /> Smart
          </span>
          <span className="text-slate-600">•</span>
          <span className="flex items-center gap-1.5 text-teal-400 text-sm font-semibold">
            <ScanFace className="w-4 h-4" /> Continuous Authentication
          </span>
        </div>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-slate-400 text-base md:text-lg leading-relaxed mb-10 animate-[slide-up_0.8s_ease_0.3s_both]">
          A multi-factor biometric authentication system that ensures only authorized drivers can operate vehicles,
          with continuous face verification throughout every journey for maximum security.
        </p>

        {/* Auth icons row */}
        <div className="flex items-center justify-center gap-4 md:gap-6 mb-12 animate-[slide-up_0.8s_ease_0.4s_both]">
          {[
            { icon: Lock, label: 'Licence' },
            { icon: Fingerprint, label: 'Fingerprint' },
            { icon: ScanFace, label: 'Face ID' },
            { icon: Shield, label: 'Verify' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 group">
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:glow-blue transition-all duration-500 group-hover:scale-110 group-hover:border-sky-500/30">
                <item.icon className="w-6 h-6 text-sky-400 group-hover:text-sky-300 transition-colors" />
              </div>
              <span className="text-xs text-slate-500 group-hover:text-slate-300 transition-colors">{item.label}</span>
              {i < 3 && (
                <div className="absolute hidden md:block" style={{ marginLeft: '100px' }}>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Team */}
        <div className="glass rounded-2xl px-6 py-4 inline-flex items-center gap-3 animate-[slide-up_0.8s_ease_0.5s_both]">
          <Users className="w-4 h-4 text-sky-400" />
          <span className="text-sm text-slate-300">
            <span className="text-white font-semibold">Team SecureDrive</span> — Innovating Vehicle Security
          </span>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-sky-500/50" />
        </div>
      </div>
    </section>
  );
}
