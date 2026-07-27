import React from 'react';
import {
  ShieldCheck,
  Share2,
  History,
  RefreshCw,
  Globe2,
  Lock,
  Users,
  Shield,
  SearchCheck,
  BarChart3,
  Zap,
  Sparkles
} from 'lucide-react';

export const FeaturesGrid: React.FC = () => {
  const features = [
    {
      title: 'Secure Cloud Storage',
      desc: 'Military-grade AES-256 server-side encryption with custom AWS KMS key management.',
      icon: ShieldCheck,
      color: 'from-blue-500 to-indigo-500'
    },
    {
      title: 'Instant File Sharing',
      desc: 'Generate temporal presigned S3 URLs with bcrypt passwords, expiry, and QR Codes.',
      icon: Share2,
      color: 'from-sky-400 to-blue-600'
    },
    {
      title: 'Version History & Snapshot',
      desc: 'Immutable object versioning allowing seamless rollbacks to any historical timestamp.',
      icon: History,
      color: 'from-purple-500 to-indigo-600'
    },
    {
      title: 'Automatic Cloud Backup',
      desc: 'Continuous background syncing and multi-part buffer uploads without CPU throttling.',
      icon: RefreshCw,
      color: 'from-amber-400 to-orange-500'
    },
    {
      title: 'Multi-Region Replication',
      desc: 'Replicate data across 32+ global AWS regions for disaster recovery and sub-20ms latency.',
      icon: Globe2,
      color: 'from-emerald-400 to-teal-600'
    },
    {
      title: 'Role-Based Access (RBAC)',
      desc: 'Enforce granular user permissions, storage quotas, and administrative audit logging.',
      icon: Lock,
      color: 'from-rose-500 to-pink-600'
    },
    {
      title: 'Real-Time Team Workspace',
      desc: 'Collaborate live with shared team folders, instant notifications, and permission hierarchy.',
      icon: Users,
      color: 'from-brand-500 to-sky-400'
    },
    {
      title: 'End-to-End Zero Knowledge',
      desc: 'Files are encrypted before leaving your browser ensuring zero key exposure.',
      icon: Shield,
      color: 'from-indigo-500 to-purple-600'
    },
    {
      title: 'Automated Virus Scan',
      desc: 'Real-time threat detection scanning every incoming upload payload for malicious code.',
      icon: SearchCheck,
      color: 'from-teal-400 to-emerald-600'
    },
    {
      title: 'Cloud Analytics Suite',
      desc: 'Chart.js telemetry tracking monthly bandwidth, file type breakdown, and geo access.',
      icon: BarChart3,
      color: 'from-amber-500 to-rose-500'
    },
    {
      title: 'CDN Edge Acceleration',
      desc: 'CloudFront CDN integration caching assets worldwide for hyper-fast download streams.',
      icon: Zap,
      color: 'from-sky-500 to-indigo-500'
    },
    {
      title: 'AI Semantic Search',
      desc: 'Locate documents instantly by natural language queries, tags, metadata, and OCR.',
      icon: Sparkles,
      color: 'from-purple-400 to-pink-500'
    }
  ];

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
          Enterprise Features
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Everything Your SaaS Infrastructure Needs
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4">
          Architected for extreme scale, security compliance, and effortless developer integration.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div
              key={idx}
              className="glass-card p-6 rounded-3xl glass-card-hover border border-white/10 flex flex-col justify-between group"
            >
              <div>
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${feat.color} flex items-center justify-center shadow-lg mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
