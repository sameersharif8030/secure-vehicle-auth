import { Car, Timer, Camera, HelpCircle, CheckCircle, ArrowDown } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import IconBox from './ui/IconBox';
import { continuousMetrics, alertActions } from '../data/continuousVerify';

export default function ContinuousVerifySection() {
  return (
    <section id="continuous" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-slate-950/50 to-gray-950" />
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Continuous Security"
          title="Continuous Verification Flow"
          subtitle="After initial authentication, the system maintains vigilance with random-interval identity checks throughout the entire journey."
        />

        <RevealWrapper className="reveal">
          {/* Main flow */}
          <div className="max-w-lg mx-auto mb-12">
            <FlowStep icon={Car} label="Vehicle Starts" desc="Initial authentication completed" color="bg-emerald-500" />
            <FlowArrow />
            <FlowStep icon={Timer} label="Random Timer (5–20 min)" desc="Unpredictable interval begins" color="bg-sky-500" />
            <FlowArrow />
            <FlowStep icon={Camera} label="Camera Checks Driver" desc="Captures and processes face image" color="bg-cyan-500" />
            <FlowArrow />
            <FlowStep icon={HelpCircle} label="Same Driver?" desc="AI compares against authenticated profile" color="bg-purple-500" />

            {/* Branch */}
            <div className="flex justify-center mt-4">
              <div className="grid grid-cols-2 gap-6 w-full max-w-lg">
                {/* YES branch */}
                <div className="flex flex-col items-center">
                  <div className="w-full glass rounded-xl p-3 text-center border border-emerald-500/20 bg-emerald-500/5 mb-3">
                    <span className="text-emerald-400 text-xs font-bold">✓ YES — Match</span>
                  </div>
                  <div className="w-px h-4 bg-emerald-500/30" />
                  <ArrowDown className="w-3 h-3 text-emerald-500/50 -my-0.5" />
                  <div className="flex items-center gap-2 glass rounded-xl px-4 py-3 mt-1 border border-emerald-500/10">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs text-white font-semibold">Continue Driving</span>
                  </div>
                  <div className="w-px h-4 bg-emerald-500/20 mt-2" />
                  <span className="text-[10px] text-slate-500 mt-1">Timer resets → Repeat</span>
                </div>

                {/* NO branch */}
                <div className="flex flex-col items-center">
                  <div className="w-full glass rounded-xl p-3 text-center border border-red-500/20 bg-red-500/5 mb-3">
                    <span className="text-red-400 text-xs font-bold">✗ NO — Mismatch</span>
                  </div>
                  <div className="w-px h-4 bg-red-500/30" />
                  <ArrowDown className="w-3 h-3 text-red-500/50 -my-0.5" />

                  <div className="flex flex-col gap-2 w-full mt-1">
                    {alertActions.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 glass rounded-lg px-3 py-2 border border-red-500/10">
                        <span className="text-xs text-white">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key metrics */}
          <div className="grid md:grid-cols-3 gap-5">
            {continuousMetrics.map((m, i) => (
              <div key={i} className="glass rounded-xl p-5 text-center hover:border-sky-500/20 transition-all duration-300">
                <p className="text-3xl font-black gradient-text mb-1">{m.value}</p>
                <p className="text-sm font-semibold text-white mb-1">{m.label}</p>
                <p className="text-xs text-slate-500">{m.desc}</p>
              </div>
            ))}
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}

function FlowStep({ icon: Icon, label, desc, color }: { icon: typeof Car; label: string; desc: string; color: string }) {
  return (
    <div className="flex items-center gap-4 glass rounded-xl px-5 py-3 group hover:border-sky-500/20 transition-all duration-300">
      <IconBox icon={Icon} color={color} size="sm" className="mb-0 flex-shrink-0" />
      <div>
        <p className="text-white text-sm font-bold">{label}</p>
        <p className="text-slate-400 text-xs">{desc}</p>
      </div>
    </div>
  );
}

function FlowArrow() {
  return (
    <div className="flex flex-col items-center my-1">
      <div className="w-px h-4 bg-gradient-to-b from-sky-500/40 to-sky-500/10" />
      <ArrowDown className="w-3 h-3 text-sky-500/40 -my-0.5" />
    </div>
  );
}
