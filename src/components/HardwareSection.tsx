import { Cpu } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import GlassCard from './ui/GlassCard';
import IconBox from './ui/IconBox';
import { hardware } from '../data/hardware';

export default function HardwareSection() {
  return (
    <section id="hardware" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-slate-950/50 to-gray-950" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Components"
          title="Hardware Components"
          subtitle="Carefully selected components balancing performance, reliability, and cost-effectiveness for a production-ready authentication system."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {hardware.map((hw, i) => (
            <HardwareCard key={i} {...hw} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HardwareCard({ icon: Icon, name, purpose, why, color, index }: {
  icon: typeof Cpu;
  name: string;
  purpose: string;
  why: string;
  color: string;
  index: number;
}) {
  return (
    <RevealWrapper className="reveal" delay={index * 80}>
      <div className="group">
        <GlassCard className="flex flex-col">
          <IconBox icon={Icon} color={color} />
          <h3 className="text-base font-bold text-white mb-2">{name}</h3>
          <p className="text-slate-400 text-xs leading-relaxed mb-3 flex-1">{purpose}</p>
          <div className="pt-3 border-t border-slate-800">
            <p className="text-xs text-sky-400/70 leading-relaxed">
              <span className="font-semibold text-sky-400">Why: </span>{why}
            </p>
          </div>
        </GlassCard>
      </div>
    </RevealWrapper>
  );
}
