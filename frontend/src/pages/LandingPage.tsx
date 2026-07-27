import React, { useState } from 'react';
import { FloatingNavbar } from '../components/FloatingNavbar';
import { HeroSection } from '../components/landing/HeroSection';
import { StatsStrip } from '../components/landing/StatsStrip';
import { TrustSection } from '../components/landing/TrustSection';
import { InteractiveDashboardPreview } from '../components/landing/InteractiveDashboardPreview';
import { FeaturesGrid } from '../components/landing/FeaturesGrid';
import { AwsArchitectureSection } from '../components/landing/AwsArchitectureSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { DeveloperSdkSection } from '../components/landing/DeveloperSdkSection';
import { MarketplaceSection } from '../components/landing/MarketplaceSection';
import { SecurityComplianceSection } from '../components/landing/SecurityComplianceSection';
import { PricingSection } from '../components/landing/PricingSection';
import { TestimonialsCarousel } from '../components/landing/TestimonialsCarousel';
import { Footer } from '../components/landing/Footer';
import { AiChatWidget } from '../components/landing/AiChatWidget';
import { CommandPalette } from '../components/CommandPalette';
import { NotificationCenter } from '../components/NotificationCenter';
import { ChevronDown } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does CloudVault X achieve direct high-speed S3 uploads?',
      a: 'CloudVault X requests temporal presigned S3 upload URLs directly from AWS SDK v3 in Node.js. Client streams bypass node web server proxy bottlenecks and transfer data straight to AWS edge locations.'
    },
    {
      q: 'Are shared links protected by password and expiration dates?',
      a: 'Yes, every shared link can be configured with bcrypt password hashes, dynamic expiration dates, download count caps, and mobile SVG QR Codes.'
    },
    {
      q: 'Can administrators set custom storage limits for team members?',
      a: 'Yes, through the enterprise Admin Panel, administrators can set individual storage quotas (e.g. 50GB, 500GB, 2TB) and manage granular RBAC role matrices.'
    },
    {
      q: 'What regulatory compliance standards does CloudVault X meet?',
      a: 'CloudVault X is designed for SOC 2 Type II, ISO 27001, GDPR, and HIPAA compliance with zero-knowledge AES-256 KMS encryption and real-time audit telemetry.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100 relative overflow-hidden font-sans selection:bg-[#3B82F6] selection:text-white">
      {/* Floating Glass Navbar */}
      <FloatingNavbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenNotifications={() => setNotificationsOpen(true)}
      />

      {/* Hero Section */}
      <HeroSection />

      {/* Statistics Strip */}
      <StatsStrip />

      {/* Trust Section */}
      <TrustSection />

      {/* Interactive Dashboard Preview */}
      <InteractiveDashboardPreview />

      {/* Features Grid */}
      <FeaturesGrid />

      {/* AWS Architecture Diagram */}
      <AwsArchitectureSection />

      {/* How It Works */}
      <HowItWorksSection />

      {/* Developer SDK & API */}
      <DeveloperSdkSection />

      {/* Marketplace & Integrations */}
      <MarketplaceSection />

      {/* Security & Compliance */}
      <SecurityComplianceSection />

      {/* Pricing Section (in Rupees ₹) */}
      <PricingSection />

      {/* Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* FAQ Accordion */}
      <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto border-t border-white/10">
        <div className="text-center mb-16">
          <span className="px-3.5 py-1.5 rounded-full glass-panel border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-card rounded-[20px] border border-white/10 overflow-hidden bg-[#0B1023]/90">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex justify-between items-center font-bold text-sm text-white hover:text-blue-300 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === idx ? 'rotate-180 text-blue-400' : 'text-slate-400'}`} />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5 text-xs text-slate-400 leading-relaxed border-t border-white/5 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Floating AI Chat Assistant */}
      <AiChatWidget />

      {/* Drawers & Modals */}
      <CommandPalette isOpen={commandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} />
      <NotificationCenter isOpen={notificationsOpen} onClose={() => setNotificationsOpen(false)} />
    </div>
  );
};
