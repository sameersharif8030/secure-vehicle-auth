import { Target } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { useScrollReveal, useCountUp } from '../hooks/useScrollReveal';
import RevealWrapper from './ui/RevealWrapper';
import GlassCard from './ui/GlassCard';
import IconBox from './ui/IconBox';
import { stats } from '../data/stats';

export default function StatsSection() {
  return (
    <section id="stats" className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="By The Numbers"
          title="Project Statistics"
          subtitle="Key performance metrics that demonstrate the reliability, speed, and comprehensive coverage of our authentication system."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon: Icon, value, suffix, prefix, label, desc, color, index }: {
  icon: typeof Target;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  desc: string;
  color: string;
  index: number;
}) {
  const { isVisible } = useScrollReveal();
  const count = useCountUp(value, 2000, isVisible);

  return (
    <RevealWrapper className="reveal" delay={index * 100}>
      <div className="group h-full">
        <GlassCard className="p-6 text-center relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-sky-500/0 to-sky-500/0 group-hover:from-sky-500/3 group-hover:to-transparent transition-all duration-700" />

          <div className="relative">
            <IconBox icon={Icon} color={color} size="lg" className="w-14 h-14 rounded-2xl mx-auto" />

            <p className="text-4xl md:text-5xl font-black gradient-text mb-1" style={{ animation: isVisible ? 'counter-glow 2s ease infinite' : 'none' }}>
              {prefix}{count}{suffix}
            </p>
            <p className="text-sm font-bold text-white mb-1">{label}</p>
            <p className="text-xs text-slate-500">{desc}</p>
          </div>
        </GlassCard>
      </div>
    </RevealWrapper>
  );
}
