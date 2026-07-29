import { ChevronRight } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import GlassCard from './ui/GlassCard';
import IconBox from './ui/IconBox';
import { solutionSteps, solutionSummaryCards } from '../data/solution';

export default function SolutionSection() {
  return (
    <section id="solution" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-slate-950/50 to-gray-950" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Our Approach"
          title="Proposed Solution"
          subtitle="A comprehensive multi-factor authentication pipeline that verifies driver identity at every stage — from ignition to journey completion."
        />

        {/* Flow */}
        <RevealWrapper className="reveal">
          {/* Desktop horizontal flow */}
          <div className="hidden lg:flex items-center justify-center gap-2 mb-16">
            {solutionSteps.map((step, i) => (
              <div key={i} className="flex items-center" style={{ animationDelay: `${i * 200}ms` }}>
                <div className="group relative flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-500`}
                    style={{ boxShadow: `0 0 30px rgba(14, 165, 233, 0.15)` }}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="mt-3 text-center">
                    <p className="text-white text-xs font-bold">{step.label}</p>
                    <p className="text-slate-500 text-[10px] mt-0.5">{step.desc}</p>
                  </div>
                  {/* Pulse ring */}
                  <div className="absolute -inset-2 rounded-2xl border border-sky-500/20 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                {i < solutionSteps.length - 1 && (
                  <div className="flex items-center mx-1 mb-8">
                    <div className="w-6 h-px bg-gradient-to-r from-sky-500/60 to-sky-500/20" />
                    <ChevronRight className="w-4 h-4 text-sky-500/40 -mx-1" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile vertical flow */}
          <div className="lg:hidden flex flex-col items-center gap-4 mb-16">
            {solutionSteps.map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="flex items-center gap-4 glass rounded-xl px-6 py-4 w-full max-w-sm">
                  <IconBox icon={step.icon} color={step.color} className="mb-0 flex-shrink-0" />
                  <div>
                    <p className="text-white text-sm font-bold">{step.label}</p>
                    <p className="text-slate-400 text-xs">{step.desc}</p>
                  </div>
                </div>
                {i < solutionSteps.length - 1 && (
                  <div className="w-px h-6 bg-gradient-to-b from-sky-500/40 to-transparent" />
                )}
              </div>
            ))}
          </div>

          {/* Summary cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {solutionSummaryCards.map((card, i) => (
              <GlassCard key={i} hover="none" className="p-6 hover:border-sky-500/20 hover:-translate-y-1">
                <span className="text-5xl font-black text-sky-500/10 group-hover:text-sky-500/20 transition-colors">{card.num}</span>
                <h4 className="text-lg font-bold text-white mt-2 mb-2">{card.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
              </GlassCard>
            ))}
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
