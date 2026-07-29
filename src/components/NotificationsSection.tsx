import { ShieldCheck } from 'lucide-react';
import SectionTitle from './SectionTitle';
import RevealWrapper from './ui/RevealWrapper';
import { notifications, notificationInfoCards } from '../data/notifications';

export default function NotificationsSection() {
  return (
    <section id="notifications" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-slate-950/50 to-gray-950" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Real-Time Alerts"
          title="Owner Notifications"
          subtitle="Instant push notifications keep vehicle owners informed of every authentication event and security alert."
        />

        <RevealWrapper className="reveal">
          <div className="flex flex-col lg:flex-row items-center gap-8 justify-center">
            {/* Phone mockup */}
            <div className="phone-mockup w-72 flex-shrink-0">
              <div className="bg-slate-900 rounded-2xl p-4 min-h-[500px]">
                {/* Phone header */}
                <div className="flex items-center justify-between mb-4 pt-4">
                  <span className="text-xs text-slate-400">9:41 AM</span>
                  <span className="text-xs text-slate-400">●●●● 5G</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center">
                    <ShieldCheck className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-white text-sm font-bold">SecureDrive</span>
                </div>

                {/* Notification cards */}
                <div className="space-y-2.5">
                  {notifications.map((notif, i) => (
                    <div
                      key={i}
                      className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/50 hover:border-sky-500/20 transition-all duration-300"
                      style={{ animation: `phone-notify 1s ease ${i * 0.2}s both` }}
                    >
                      <div className="flex items-start gap-2.5">
                        <div className={`w-7 h-7 rounded-lg ${notif.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <notif.icon className="w-3.5 h-3.5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-0.5">
                            <p className="text-white text-xs font-bold truncate">{notif.title}</p>
                          </div>
                          <p className="text-slate-400 text-[10px] leading-relaxed line-clamp-2">{notif.message}</p>
                          <p className="text-slate-600 text-[9px] mt-1">{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Info cards */}
            <div className="flex-1 max-w-lg space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Stay Informed, Stay Secure</h3>
              {notificationInfoCards.map((item, i) => (
                <div key={i} className="glass rounded-xl p-4 hover:border-sky-500/20 transition-all duration-300 group">
                  <h4 className="text-sm font-bold text-white mb-1 group-hover:text-sky-400 transition-colors">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
