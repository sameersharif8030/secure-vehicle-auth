import { User, Car, ShieldCheck, MapPin, Clock, ScanFace, CreditCard, AlertTriangle, Activity } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import { timelineEvents } from '../data/dashboard';

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Live Preview"
          title="Dashboard Preview"
          subtitle="A real-time monitoring dashboard providing fleet managers and vehicle owners with comprehensive authentication insights."
        />

        <RevealWrapper className="reveal">
          {/* Dashboard mockup */}
          <div className="glass rounded-3xl p-4 md:p-6 shadow-2xl shadow-black/30 border border-sky-500/10">
            {/* Header bar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-bold text-sm">SecureDrive Dashboard</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs font-medium">System Active</span>
              </div>
            </div>

            {/* Grid */}
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              {/* Driver info */}
              <div className="glass-light rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">Rahul Sharma</p>
                    <p className="text-slate-400 text-xs">DL-04-2021-0087452</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <InfoBadge label="Status" value="Authenticated" color="text-emerald-400" />
                  <InfoBadge label="Role" value="Primary Driver" color="text-sky-400" />
                </div>
              </div>

              {/* Vehicle status */}
              <div className="glass-light rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Car className="w-4 h-4 text-sky-400" />
                  <span className="text-white text-sm font-bold">Vehicle Status</span>
                </div>
                <div className="space-y-2">
                  <InfoRow label="Vehicle" value="MH-02-AB-1234" />
                  <InfoRow label="Engine" value="Running" valueColor="text-emerald-400" />
                  <InfoRow label="Speed" value="45 km/h" />
                  <InfoRow label="Trip Duration" value="41 min" />
                </div>
              </div>

              {/* Auth status */}
              <div className="glass-light rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-white text-sm font-bold">Authentication</span>
                </div>
                <div className="space-y-2">
                  <InfoRow label="Licence" value="✓ Verified" valueColor="text-emerald-400" />
                  <InfoRow label="Fingerprint" value="✓ Matched" valueColor="text-emerald-400" />
                  <InfoRow label="Face ID" value="✓ 98.7%" valueColor="text-emerald-400" />
                  <InfoRow label="Alerts" value="0 Active" valueColor="text-sky-400" />
                </div>
              </div>
            </div>

            {/* Second row */}
            <div className="grid md:grid-cols-4 gap-4 mb-4">
              <MetricCard icon={MapPin} label="GPS Location" value="19.0760° N, 72.8777° E" sub="Mumbai, Maharashtra" />
              <MetricCard icon={Clock} label="Last Verification" value="08:41:33 AM" sub="14 minutes ago" />
              <MetricCard icon={ScanFace} label="Face Confidence" value="98.1%" sub="Above threshold (85%)" />
              <MetricCard icon={CreditCard} label="Licence Status" value="Valid" sub="Expires: 2028-03-15" />
            </div>

            {/* Timeline */}
            <div className="glass-light rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-4 h-4 text-sky-400" />
                <span className="text-white text-sm font-bold">Authentication Timeline</span>
              </div>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-2">
                {timelineEvents.map((evt, i) => (
                  <div key={i} className="flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-white/5 transition-colors">
                    <span className="text-xs font-mono text-slate-500 w-16 flex-shrink-0">{evt.time}</span>
                    <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${evt.type === 'success' ? 'bg-emerald-400' : 'bg-sky-400'}`} />
                    <span className="text-xs text-slate-300">{evt.event}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts bar */}
            <div className="mt-4 glass-light rounded-xl p-3 flex items-center gap-3 border border-emerald-500/10">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <span className="text-xs text-emerald-400 font-medium">All systems normal — No active alerts</span>
              <div className="ml-auto flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-slate-600" />
                <span className="text-xs text-slate-600">0 warnings</span>
              </div>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}

function InfoBadge({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-slate-900/50 rounded-lg p-2 text-center">
      <p className="text-[10px] text-slate-500 mb-0.5">{label}</p>
      <p className={`text-xs font-bold ${color}`}>{value}</p>
    </div>
  );
}

function InfoRow({ label, value, valueColor = 'text-slate-300' }: { label: string; value: string; valueColor?: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-slate-500">{label}</span>
      <span className={`text-xs font-semibold ${valueColor}`}>{value}</span>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, sub }: { icon: typeof MapPin; label: string; value: string; sub: string }) {
  return (
    <div className="glass-light rounded-xl p-3 hover:border-sky-500/20 transition-all duration-300">
      <div className="flex items-center gap-1.5 mb-2">
        <Icon className="w-3.5 h-3.5 text-sky-400" />
        <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">{label}</span>
      </div>
      <p className="text-sm font-bold text-white mb-0.5">{value}</p>
      <p className="text-[10px] text-slate-500">{sub}</p>
    </div>
  );
}
