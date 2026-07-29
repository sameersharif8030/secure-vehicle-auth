import { AlertTriangle, Shield, Heart } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import GlassCard from './ui/GlassCard';
import IconBox from './ui/IconBox';
import { summaryItems } from '../data/summary';

export default function SummarySection() {
  return (
    <section id="summary" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-slate-950/50 to-gray-950" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Conclusion"
          title="Project Summary"
          subtitle="A comprehensive overview of our secure vehicle driver authentication and continuous identity verification system."
        />

        {/* Summary cards */}
        <div className="space-y-5 mb-20">
          {summaryItems.map((item, i) => (
            <SummaryCard key={i} {...item} index={i} />
          ))}
        </div>

        {/* Thank You Slide */}
        <RevealWrapper className="reveal">
          <div className="glass rounded-3xl p-10 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-sky-500/5">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 via-transparent to-cyan-500/5" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />

            <div className="relative">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-sky-500/30 animate-float">
                <Shield className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
                <span className="gradient-text">Thank You</span>
              </h2>

              <p className="text-xl md:text-2xl text-white font-light mb-2">
                Secure Vehicle Driver Authentication
              </p>
              <p className="text-lg text-slate-400 mb-8">
                & Continuous Identity Verification System
              </p>

              <div className="flex items-center justify-center gap-3 mb-8">
                <span className="text-sky-400 text-sm font-semibold">Secure</span>
                <span className="text-slate-600">•</span>
                <span className="text-cyan-400 text-sm font-semibold">Smart</span>
                <span className="text-slate-600">•</span>
                <span className="text-teal-400 text-sm font-semibold">Continuous Authentication</span>
              </div>

              <div className="glass rounded-xl px-6 py-3 inline-flex items-center gap-2 mb-6">
                <Heart className="w-4 h-4 text-rose-400" />
                <span className="text-sm text-slate-300">
                  Built with passion by <span className="text-white font-bold">Team SecureDrive</span>
                </span>
              </div>

              <div className="flex items-center justify-center gap-2 text-slate-600 text-xs">
                <span>Hackathon 2025</span>
                <span>•</span>
                <span>Innovating Vehicle Security</span>
              </div>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}

function SummaryCard({ icon: Icon, title, content, color, index }: {
  icon: typeof AlertTriangle;
  title: string;
  content: string;
  color: string;
  index: number;
}) {
  return (
    <RevealWrapper className={index % 2 === 0 ? 'reveal-left' : 'reveal-right'} delay={index * 100}>
      <GlassCard hover="none" className="p-6 hover:border-sky-500/20 hover:-translate-y-1 group flex gap-5 items-start">
        <IconBox icon={Icon} color={color} className="flex-shrink-0" />
        <div>
          <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed">{content}</p>
        </div>
      </GlassCard>
    </RevealWrapper>
  );
}
