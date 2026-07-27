import React from 'react';
import { Lock, ShieldCheck, FileCheck, Award, Key, Smartphone, Activity, Server, HeartHandshake } from 'lucide-react';

export const SecurityComplianceSection: React.FC = () => {
  const securityItems = [
    { title: 'SOC 2 Type II Certified', desc: 'Independently audited security, availability, and confidentiality compliance.', icon: ShieldCheck },
    { title: 'ISO 27001 Certified', desc: 'Global gold standard for information security management systems.', icon: Award },
    { title: 'GDPR & EU Compliant', desc: 'Strict data residency controls and right-to-be-forgotten privacy rules.', icon: FileCheck },
    { title: 'HIPAA Compliant', desc: 'Secure healthcare data vaulting with encrypted BAA agreements.', icon: HeartHandshake },
    { title: '99.999999999% SLA', desc: 'AWS S3 11-Nines durability guarantee backed by SLA credit policies.', icon: Server },
    { title: 'AWS Premier Partner', desc: 'Direct AWS SDK v3 integration with native CloudFront & KMS.', icon: Lock },
    { title: 'AWS IAM & RBAC Matrix', desc: 'Role-based access permissions and temporal S3 presigned scopes.', icon: Key },
    { title: 'MFA & Audit Logs', desc: 'Mandatory TOTP authenticator verification and Winston telemetry.', icon: Activity }
  ];

  return (
    <section id="security" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="px-3.5 py-1.5 rounded-full glass-panel border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
          Bank-Grade Compliance
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Enterprise Security & Global Compliance
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4">
          Trusted by Fortune 500 enterprises with stringent regulatory compliance requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {securityItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="glass-card p-6 rounded-3xl border border-white/10 glass-card-hover flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
