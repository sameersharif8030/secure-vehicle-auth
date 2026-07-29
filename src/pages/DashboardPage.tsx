import { ArrowLeft, Shield, User, Car, Activity, Bell, MapPin, AlertTriangle, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DashboardPreview from '../components/DashboardPreview';

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-950 text-slate-200">
      {/* Top bar */}
      <div className="glass sticky top-0 z-50 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Back</span>
              </button>
              <div className="h-6 w-px bg-slate-800" />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white text-sm">SecureDrive Dashboard</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-xs font-medium">System Active</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatusCard icon={User} label="Current Driver" value="Rahul Sharma" sub="DL-04-2021-0087452" color="from-sky-500 to-cyan-500" />
          <StatusCard icon={Car} label="Vehicle" value="MH-02-AB-1234" sub="Engine: Running · 45 km/h" color="from-emerald-500 to-green-500" />
          <StatusCard icon={Activity} label="Auth Status" value="All 3 Factors" sub="Licence · FP · Face ID" color="from-violet-500 to-purple-500" />
          <StatusCard icon={MapPin} label="Location" value="Mumbai, MH" sub="19.0760° N, 72.8777° E" color="from-amber-500 to-orange-500" />
        </div>

        {/* Dashboard preview */}
        <DashboardPreview />

        {/* Alert history */}
        <div className="mt-8 glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 text-sky-400" />
            <h3 className="text-sm font-bold text-white">Alert History</h3>
          </div>
          <div className="space-y-2">
            {[
              { icon: AlertTriangle, msg: 'Face match confidence dropped to 82% (below 85% threshold)', time: '2 hours ago', type: 'warning' },
              { icon: CheckCircle, msg: 'Continuous verification passed — Match 97.4%', time: '1 hour ago', type: 'success' },
              { icon: AlertTriangle, msg: 'Fingerprint scan failed — 3 attempts remaining', time: '30 min ago', type: 'danger' },
              { icon: CheckCircle, msg: 'Re-authentication successful after engine restart', time: '15 min ago', type: 'success' },
            ].map((alert, i) => (
              <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl ${alert.type === 'success' ? 'bg-emerald-500/5 border border-emerald-500/10' : alert.type === 'warning' ? 'bg-amber-500/5 border border-amber-500/10' : 'bg-red-500/5 border border-red-500/10'}`}>
                <alert.icon className={`w-4 h-4 ${alert.type === 'success' ? 'text-emerald-400' : alert.type === 'warning' ? 'text-amber-400' : 'text-red-400'}`} />
                <span className="text-xs text-slate-300 flex-1">{alert.msg}</span>
                <span className="text-[10px] text-slate-600 flex-shrink-0">{alert.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusCard({ icon: Icon, label, value, sub, color }: { icon: typeof User; label: string; value: string; sub: string; color: string }) {
  return (
    <div className="glass rounded-xl p-4 hover:border-sky-500/20 transition-all duration-300">
      <div className="flex items-center gap-3 mb-2">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="text-xs text-slate-500 font-medium">{label}</span>
      </div>
      <p className="text-white text-sm font-bold">{value}</p>
      <p className="text-xs text-slate-500">{sub}</p>
    </div>
  );
}
