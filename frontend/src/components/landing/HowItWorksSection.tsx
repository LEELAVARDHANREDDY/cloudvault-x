import React from 'react';
import { UserPlus, UploadCloud, ShieldCheck, Share2, ArrowRight } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Provision Enterprise Vault',
      desc: 'Create your organization account in 30 seconds with 50 GB instant AWS S3 storage quota.',
      icon: UserPlus,
      color: 'from-brand-600 to-sky-400'
    },
    {
      num: '02',
      title: 'Direct S3 Presigned Upload',
      desc: 'Drag & drop single or multi-gigabyte files with high speed client-side S3 stream acceleration.',
      icon: UploadCloud,
      color: 'from-indigo-500 to-purple-500'
    },
    {
      num: '03',
      title: 'Zero-Knowledge Security',
      desc: 'Data is automatically protected with AES-256 KMS encryption and malware verification.',
      icon: ShieldCheck,
      color: 'from-emerald-400 to-teal-600'
    },
    {
      num: '04',
      title: 'Share Anywhere via QR & Password',
      desc: 'Distribute temporal links protected by bcrypt passwords, expiration dates, and SVG QR Codes.',
      icon: Share2,
      color: 'from-amber-400 to-rose-500'
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
          Seamless Workflow
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          How CloudVault X Operates
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4">
          Four simple steps from account provisioning to high-performance global asset sharing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div key={idx} className="glass-card p-6 rounded-3xl border border-white/10 flex flex-col justify-between relative group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${step.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl font-extrabold font-mono text-slate-600 group-hover:text-brand-400 transition-colors">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
