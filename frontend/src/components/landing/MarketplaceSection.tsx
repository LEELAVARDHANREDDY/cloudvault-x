import React from 'react';
import { Layers, CheckCircle2, ArrowUpRight } from 'lucide-react';

export const MarketplaceSection: React.FC = () => {
  const integrations = [
    { name: 'GitHub Actions', desc: 'Automate container S3 deployments and release asset sync.', cat: 'DevOps' },
    { name: 'Slack Workspaces', desc: 'Real-time security notifications & share link alerts in channels.', cat: 'Communication' },
    { name: 'Jira Software', desc: 'Attach AWS S3 presigned asset links directly to engineering tickets.', cat: 'Project Management' },
    { name: 'Figma Studio', desc: 'Auto-sync design system assets to CloudVault X cloud storage.', cat: 'Design' },
    { name: 'VSCode IDE', desc: 'Direct cloud vault storage explorer extension for VSCode.', cat: 'Developer Tools' },
    { name: 'Zapier Webhooks', desc: 'Trigger 5,000+ app workflows on file upload or trash event.', cat: 'Automation' }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
          Ecosystem Integrations
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Connects Seamlessly With Your Toolstack
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4">
          Pre-built webhooks, native integrations, and OAuth SSO providers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {integrations.map((item, idx) => (
          <div key={idx} className="glass-card p-6 rounded-3xl border border-white/10 glass-card-hover flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded-full bg-white/5 text-slate-400 font-mono text-[10px] uppercase font-bold">
                  {item.cat}
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-brand-400 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{item.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> Verified Integration
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
