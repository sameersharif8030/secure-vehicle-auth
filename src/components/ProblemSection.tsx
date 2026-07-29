import { CarFront } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import GlassCard from './ui/GlassCard';
import IconBox from './ui/IconBox';
import { problems } from '../data/problems';

export default function ProblemSection() {
  return (
    <section id="problem" className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="The Challenge"
          title="Why Current Systems Fail"
          subtitle="Traditional vehicle security relies on single-point authentication that leaves critical gaps in driver verification and continuous monitoring."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, i) => (
            <ProblemCard key={i} {...problem} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemCard({ icon: Icon, title, description, color, stat, statLabel, index }: {
  icon: typeof CarFront;
  title: string;
  description: string;
  color: string;
  stat: string;
  statLabel: string;
  index: number;
}) {
  return (
    <RevealWrapper className="reveal" delay={index * 100}>
      <div className="group">
        <GlassCard hover="none" className="p-6 hover:border-red-500/20 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/5">
          <IconBox icon={Icon} color={color} />
          <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">{description}</p>
          <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
            <span className="text-2xl font-black gradient-text-warm">{stat}</span>
            <span className="text-xs text-slate-500">{statLabel}</span>
          </div>
        </GlassCard>
      </div>
    </RevealWrapper>
  );
}
