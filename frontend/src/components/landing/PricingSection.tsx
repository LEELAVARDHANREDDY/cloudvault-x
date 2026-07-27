import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Sparkles, ArrowRight, User, Users as UsersIcon, Building2 } from 'lucide-react';

export const PricingSection: React.FC = () => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('yearly');
  const navigate = useNavigate();

  const plans = [
    {
      name: 'Starter',
      desc: 'Ideal for individuals and small projects.',
      priceMonthly: '₹0',
      priceYearly: '₹0',
      storage: '10 GB AWS S3 Storage',
      features: [
        'Presigned S3 URL Direct Uploads',
        'Password Protected Share Links',
        'In-App Document Previews',
        'Community Discord Support'
      ],
      popular: false,
      btnText: 'Start Free Trial',
      icon: User
    },
    {
      name: 'Professional',
      desc: 'For professional developers and small teams.',
      priceMonthly: '₹1,499',
      priceYearly: '₹1,199',
      storage: '500 GB AWS High-Speed Vault',
      features: [
        'Up to 10 Teammates & Custom Roles',
        'QR Code & Link Expiration Control',
        'Real-Time Telemetry & Monitoring',
        '2FA Security & Audit Logs'
      ],
      popular: false,
      btnText: 'Get Started',
      icon: UsersIcon
    },
    {
      name: 'Business',
      desc: 'For growing startups and engineering departments.',
      priceMonthly: '₹3,999',
      priceYearly: '₹3,199',
      storage: '2 TB High-Speed AWS Vault',
      features: [
        'Unlimited Teammates & Granular RBAC',
        'Multi-Region Replication (32+ Regions)',
        'Custom KMS Encryption Keys',
        'SOC2 & GDPR Compliance Reports',
        'Automated Payload Scanning'
      ],
      popular: true,
      btnText: 'Deploy Business Tier',
      icon: Sparkles
    },
    {
      name: 'Enterprise',
      desc: 'Custom AWS VPC deployment with SLA guarantee.',
      priceMonthly: 'Custom',
      priceYearly: 'Custom',
      storage: '50 TB Dedicated AWS Vault',
      features: [
        'Dedicated AWS EC2 & S3 Infrastructure',
        '24/7 Dedicated Cloud Security Engineer',
        '99.999999999% Durability SLA Guarantee',
        'Custom SSO OAuth & SAML Integrations'
      ],
      popular: false,
      btnText: 'Contact Sales',
      icon: Building2
    }
  ];

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto border-t border-white/10">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="px-3.5 py-1.5 rounded-full glass-panel border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
          Flexible Pricing
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Simple, Transparent Pricing
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Deploy your AWS S3 vault capacity with zero hidden fees.
        </p>

        {/* Billing Period Toggle */}
        <div className="inline-flex items-center gap-3 mt-6 p-1.5 rounded-2xl glass-panel border border-white/10">
          <button
            onClick={() => setBillingPeriod('monthly')}
            className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all ${
              billingPeriod === 'monthly' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              billingPeriod === 'yearly' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Annual Billing{' '}
            <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-bold text-[9px]">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {plans.map((plan, idx) => {
          const Icon = plan.icon;
          return (
            <div
              key={idx}
              className={`glass-card p-6 rounded-[24px] border flex flex-col justify-between relative transition-all duration-300 ${
                plan.popular
                  ? 'border-purple-500 shadow-[0_0_35px_rgba(139,92,246,0.3)] bg-[#0B1023]/95 lg:-translate-y-2'
                  : 'border-white/10 bg-[#111827]/80 hover:border-white/20'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-extrabold text-[10px] uppercase tracking-wider shadow-lg flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-300" /> MOST POPULAR
                </span>
              )}
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{plan.name}</h3>
                </div>

                <p className="text-[11px] text-slate-400 mt-1 min-h-[32px]">{plan.desc}</p>
                <div className="my-5">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono">
                    {billingPeriod === 'monthly' ? plan.priceMonthly : plan.priceYearly}
                  </span>
                  {plan.priceMonthly !== 'Custom' && <span className="text-xs text-slate-400"> / month</span>}
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 mb-5 text-xs font-semibold text-blue-300 text-center font-mono">
                  {plan.storage}
                </div>

                <ul className="space-y-3 text-xs text-slate-300 mb-6">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => navigate('/signup')}
                className={`w-full py-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:scale-105'
                    : plan.name === 'Enterprise'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg hover:scale-105'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:scale-105'
                }`}
              >
                <span>{plan.btnText}</span> <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
