import { ShieldCheck, X, Check, Minus } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import { comparisons } from '../data/benefits';

export default function BenefitsSection() {
  return (
    <section id="benefits" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-slate-950/50 to-gray-950" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Why Choose Us"
          title="Benefits Comparison"
          subtitle="See how our smart authentication system compares against traditional vehicle security in every critical dimension."
        />

        <RevealWrapper className="reveal">
          <div className="glass rounded-2xl overflow-hidden shadow-2xl shadow-black/30">
            {/* Table header */}
            <div className="grid grid-cols-3 gap-4 p-4 md:p-6 bg-slate-900/50 border-b border-slate-800">
              <div className="text-sm font-bold text-white">Feature</div>
              <div className="text-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Traditional</span>
                <p className="text-[10px] text-slate-600 mt-0.5">Key/Fob System</p>
              </div>
              <div className="text-center">
                <span className="text-xs font-bold gradient-text uppercase tracking-wider">Smart Auth</span>
                <p className="text-[10px] text-sky-500/50 mt-0.5">Our System</p>
              </div>
            </div>

            {/* Table rows */}
            {comparisons.map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-3 gap-4 px-4 md:px-6 py-3 border-b border-slate-800/50 hover:bg-white/5 transition-colors ${
                  i % 2 === 0 ? 'bg-transparent' : 'bg-slate-900/20'
                }`}
              >
                <div className="text-sm text-white font-medium flex items-center">{row.feature}</div>
                <div className="text-center flex items-center justify-center gap-1.5">
                  {row.tradLevel === 'none' ? (
                    <X className="w-4 h-4 text-red-400" />
                  ) : (
                    <Minus className="w-4 h-4 text-amber-400" />
                  )}
                  <span className={`text-xs ${row.tradLevel === 'none' ? 'text-red-400' : 'text-amber-400'}`}>
                    {row.traditional}
                  </span>
                </div>
                <div className="text-center flex items-center justify-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs text-emerald-400">{row.smart}</span>
                </div>
              </div>
            ))}

            {/* Summary bar */}
            <div className="p-4 md:p-6 bg-gradient-to-r from-sky-500/5 to-cyan-500/5 border-t border-sky-500/10">
              <div className="flex items-center justify-center gap-3">
                <ShieldCheck className="w-5 h-5 text-sky-400" />
                <span className="text-sm font-bold text-white">
                  Our system provides <span className="gradient-text">10x better security</span> than traditional methods
                </span>
              </div>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
