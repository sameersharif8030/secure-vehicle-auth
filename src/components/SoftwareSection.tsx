import { Code } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import GlassCard from './ui/GlassCard';
import IconBox from './ui/IconBox';
import { softwareStack } from '../data/software';

export default function SoftwareSection() {
  return (
    <section id="software" className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Technology"
          title="Software Stack"
          subtitle="A modern technology stack combining embedded systems programming with AI-powered computer vision and web technologies."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {softwareStack.map((tech, i) => (
            <TechCard key={i} {...tech} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TechCard({ icon: Icon, name, category, description, color, index }: {
  icon: typeof Code;
  name: string;
  category: string;
  description: string;
  color: string;
  index: number;
}) {
  return (
    <RevealWrapper className="reveal" delay={index * 80}>
      <div className="group">
        <GlassCard hover="none" className="hover:border-sky-500/20 hover:-translate-y-1 flex flex-col">
          <div className="flex items-center gap-3 mb-3">
            <IconBox icon={Icon} color={color} size="sm" className="mb-0" />
            <div>
              <h3 className="text-sm font-bold text-white">{name}</h3>
              <span className="text-[10px] font-semibold text-sky-400/60 uppercase tracking-wider">{category}</span>
            </div>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed flex-1">{description}</p>
        </GlassCard>
      </div>
    </RevealWrapper>
  );
}
