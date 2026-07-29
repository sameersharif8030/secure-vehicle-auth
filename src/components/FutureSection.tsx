import { EyeOff } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import GlassCard from './ui/GlassCard';
import IconBox from './ui/IconBox';
import { futureEnhancements } from '../data/future';

export default function FutureSection() {
  return (
    <section id="future" className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Roadmap"
          title="Future Enhancements"
          subtitle="Our development roadmap for expanding the system with additional safety features, biometric modalities, and enterprise capabilities."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {futureEnhancements.map((item, i) => (
            <FutureCard key={i} {...item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FutureCard({ icon: Icon, name, desc, phase, color, index }: {
  icon: typeof EyeOff;
  name: string;
  desc: string;
  phase: string;
  color: string;
  index: number;
}) {
  return (
    <RevealWrapper className="reveal" delay={index * 80}>
      <div className="group">
        <GlassCard className="relative overflow-hidden">
          <div className="absolute top-3 right-3">
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
              {phase}
            </span>
          </div>
          <IconBox icon={Icon} color={color} size="md" />
          <h3 className="text-sm font-bold text-white mb-1.5 pr-16">{name}</h3>
          <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
        </GlassCard>
      </div>
    </RevealWrapper>
  );
}
