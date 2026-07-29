import { CreditCard } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import GlassCard from './ui/GlassCard';
import IconBox from './ui/IconBox';
import { features } from '../data/features';

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Capabilities"
          title="Feature Showcase"
          subtitle="A comprehensive suite of security features designed to provide multi-layered protection for every vehicle and journey."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, name, desc, color, index }: {
  icon: typeof CreditCard;
  name: string;
  desc: string;
  color: string;
  index: number;
}) {
  return (
    <RevealWrapper className="reveal" delay={index * 60}>
      <div className="group cursor-pointer">
        <GlassCard className="hover:border-sky-500/20 relative overflow-hidden">
          {/* Hover glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-sky-500/0 to-cyan-500/0 group-hover:from-sky-500/5 group-hover:to-cyan-500/5 transition-all duration-500" />

          <div className="relative">
            <IconBox icon={Icon} color={color} size="md" className="group-hover:rotate-3" />
            <h3 className="text-sm font-bold text-white mb-1.5">{name}</h3>
            <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
          </div>
        </GlassCard>
      </div>
    </RevealWrapper>
  );
}
