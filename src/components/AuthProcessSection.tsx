import { Power } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import { authSteps, statusColors, dotColors } from '../data/authProcess';

export default function AuthProcessSection() {
  return (
    <section id="auth-process" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-slate-950/50 to-gray-950" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-[600px] bg-sky-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Step by Step"
          title="Authentication Process"
          subtitle="A complete end-to-end authentication timeline — from vehicle power-on to continuous driver verification throughout the journey."
        />

        <RevealWrapper className="reveal">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500/40 via-sky-500/20 to-sky-500/40 md:-translate-x-px" />

            {authSteps.map((step, i) => (
              <TimelineStep key={i} {...step} index={i} isLeft={i % 2 === 0} />
            ))}
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}

function TimelineStep({ icon: Icon, label, desc, status, index, isLeft }: {
  icon: typeof Power;
  label: string;
  desc: string;
  status: string;
  index: number;
  isLeft: boolean;
}) {
  const statusColor = statusColors[status] || 'border-sky-500/30 bg-sky-500/10';
  const dotColor = dotColors[status] || 'bg-sky-500';

  return (
    <RevealWrapper className={isLeft ? 'reveal-left' : 'reveal-right'} delay={index * 100}>
      <div className="relative flex items-center mb-6">
        {/* Mobile layout */}
        <div className="md:hidden flex items-start gap-4 pl-14 w-full">
          <div className={`absolute left-4 w-4 h-4 rounded-full ${dotColor} shadow-lg z-10`} style={{ top: '50%', transform: 'translateY(-50%)' }}>
            <div className={`absolute inset-0 rounded-full ${dotColor} animate-ping opacity-20`} />
          </div>
          <div className={`glass rounded-xl p-4 w-full border ${statusColor}`}>
            <div className="flex items-center gap-3">
              <Icon className="w-5 h-5 text-sky-400 flex-shrink-0" />
              <div>
                <p className="text-white text-sm font-bold">{label}</p>
                <p className="text-slate-400 text-xs">{desc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop layout */}
        <div className="hidden md:flex items-center w-full">
          {isLeft ? (
            <>
              <div className="w-1/2 pr-8 text-right">
                <div className={`glass rounded-xl p-4 inline-block border ${statusColor} group hover:-translate-y-1 transition-all duration-300`}>
                  <div className="flex items-center gap-3 justify-end">
                    <div>
                      <p className="text-white text-sm font-bold">{label}</p>
                      <p className="text-slate-400 text-xs">{desc}</p>
                    </div>
                    <Icon className="w-5 h-5 text-sky-400 flex-shrink-0" />
                  </div>
                </div>
              </div>
              <div className={`absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full ${dotColor} shadow-lg z-10`}>
                <div className={`absolute inset-0 rounded-full ${dotColor} animate-ping opacity-20`} />
              </div>
              <div className="w-1/2" />
            </>
          ) : (
            <>
              <div className="w-1/2" />
              <div className={`absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full ${dotColor} shadow-lg z-10`}>
                <div className={`absolute inset-0 rounded-full ${dotColor} animate-ping opacity-20`} />
              </div>
              <div className="w-1/2 pl-8">
                <div className={`glass rounded-xl p-4 inline-block border ${statusColor} group hover:-translate-y-1 transition-all duration-300`}>
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-sky-400 flex-shrink-0" />
                    <div>
                      <p className="text-white text-sm font-bold">{label}</p>
                      <p className="text-slate-400 text-xs">{desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </RevealWrapper>
  );
}
