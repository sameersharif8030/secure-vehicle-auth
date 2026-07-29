import { ArrowDown, ArrowRight } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import IconBox from './ui/IconBox';
import { mainFlow, sideModules } from '../data/architecture';

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="System Design"
          title="System Architecture"
          subtitle="A comprehensive hardware-software architecture integrating biometric sensors, edge computing, and cloud connectivity."
        />

        <RevealWrapper className="reveal">
          <div className="flex flex-col lg:flex-row gap-8 justify-center items-start">
            {/* Main flow */}
            <div className="glass rounded-2xl p-8 flex-1 max-w-lg mx-auto">
              <h3 className="text-sm font-bold text-sky-400 mb-6 text-center tracking-widest uppercase">Core Pipeline</h3>
              <div className="flex flex-col items-center">
                {mainFlow.map((item, i) => (
                  <div key={i} className="flex flex-col items-center w-full">
                    <div className="flex items-center gap-4 w-full glass-light rounded-xl px-5 py-3 group hover:border-sky-500/30 transition-all duration-300 hover:-translate-y-0.5">
                      <IconBox icon={item.icon} color={item.color} size="sm" className="mb-0 flex-shrink-0" />
                      <span className="text-white text-sm font-semibold">{item.label}</span>
                    </div>
                    {i < mainFlow.length - 1 && (
                      <div className="flex flex-col items-center my-1">
                        <div className="w-px h-4 bg-gradient-to-b from-sky-500/40 to-sky-500/10" />
                        <ArrowDown className="w-3 h-3 text-sky-500/40 -my-0.5" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Connection line */}
            <div className="hidden lg:flex items-center self-center">
              <div className="w-8 h-px bg-gradient-to-r from-sky-500/40 to-sky-500/10" />
              <ArrowRight className="w-4 h-4 text-sky-500/30" />
            </div>

            {/* Side modules */}
            <div className="glass rounded-2xl p-8 lg:max-w-xs w-full mx-auto">
              <h3 className="text-sm font-bold text-cyan-400 mb-6 text-center tracking-widest uppercase">Connected Modules</h3>
              <div className="flex flex-col gap-4">
                {sideModules.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 glass-light rounded-xl px-5 py-3 group hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-0.5">
                    <IconBox icon={item.icon} color={item.color} size="sm" className="mb-0 flex-shrink-0" />
                    <span className="text-white text-sm font-semibold">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Info note */}
              <div className="mt-6 p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10">
                <p className="text-xs text-slate-400 leading-relaxed">
                  All modules communicate via WiFi/BLE with the central ESP32/Raspberry Pi, enabling real-time data flow and cloud synchronization.
                </p>
              </div>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
