import React from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Zap,
  Cpu,
  Server,
  HardDrive,
  Database,
  Activity,
  Key,
  ShieldCheck
} from 'lucide-react';

export const AwsArchitectureSection: React.FC = () => {
  const nodes = [
    { title: 'User Browser', desc: 'React 19 SPA', icon: Globe, color: 'text-sky-400', bg: 'bg-sky-500/10 border-sky-500/30' },
    { title: 'Amazon CloudFront', desc: 'CDN Edge Acceleration', icon: Zap, color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/30' },
    { title: 'Application Load Balancer', desc: 'AWS ALB & Nginx SSL', icon: Cpu, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30' },
    { title: 'Amazon EC2 Cluster', desc: 'Docker Express API', icon: Server, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/30' },
    { title: 'Amazon S3 Vault', desc: 'AES-256 Object Storage', icon: HardDrive, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30' },
    { title: 'MongoDB Atlas', desc: 'Replicated Database', icon: Database, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' },
    { title: 'Amazon CloudWatch', desc: 'Telemetry & Logs', icon: Activity, color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/30' },
    { title: 'AWS IAM & KMS', desc: 'Presigned Token Security', icon: Key, color: 'text-teal-400', bg: 'bg-teal-500/10 border-teal-500/30' }
  ];

  return (
    <section id="architecture" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
          Enterprise Cloud Topology
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Interactive AWS Infrastructure Flow
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4">
          Visualizing data streams from user browser authorization to AWS edge distribution.
        </p>
      </div>

      {/* Animated Workflow Diagram Grid */}
      <div className="glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden bg-[#050816]/90">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {nodes.map((node, idx) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05, y: -4 }}
                className={`p-5 rounded-2xl glass-card border ${node.bg} flex items-center justify-between shadow-xl relative group`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl bg-[#050816] ${node.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-brand-300 transition-colors">
                      {node.title}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">{node.desc}</p>
                  </div>
                </div>

                <div className="w-6 h-6 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-slate-400 font-mono text-[10px]">
                  0{idx + 1}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Data Stream Indicator */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>AWS ALB Load Balancer & Presigned Tokens Active</span>
          </div>
          <span className="font-mono text-brand-400">Throughput: 10.4 Gbps • Encryption: KMS AES-256</span>
        </div>
      </div>
    </section>
  );
};
