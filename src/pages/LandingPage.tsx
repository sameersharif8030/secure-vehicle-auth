import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ProblemSection from '../components/ProblemSection';
import SolutionSection from '../components/SolutionSection';
import ArchitectureSection from '../components/ArchitectureSection';
import HardwareSection from '../components/HardwareSection';
import SoftwareSection from '../components/SoftwareSection';
import AuthProcessSection from '../components/AuthProcessSection';
import FeaturesSection from '../components/FeaturesSection';
import ContinuousVerifySection from '../components/ContinuousVerifySection';
import DashboardPreview from '../components/DashboardPreview';
import NotificationsSection from '../components/NotificationsSection';
import FutureSection from '../components/FutureSection';
import BenefitsSection from '../components/BenefitsSection';
import StatsSection from '../components/StatsSection';
import SummarySection from '../components/SummarySection';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <div className="relative h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />
      </div>
      <ProblemSection />
      <SolutionSection />
      <ArchitectureSection />
      <HardwareSection />
      <SoftwareSection />
      <AuthProcessSection />
      <FeaturesSection />
      <ContinuousVerifySection />
      <DashboardPreview />
      <NotificationsSection />
      <FutureSection />
      <BenefitsSection />
      <StatsSection />
      <SummarySection />
      <footer className="relative py-8 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-slate-600">
            &copy; 2025 SecureDrive — Secure Vehicle Driver Authentication System. Built for Hackathon 2025.
          </p>
        </div>
      </footer>
    </>
  );
}
