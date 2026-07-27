import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HardDrive,
  BarChart3,
  Activity,
  Folder,
  FileText,
  Upload,
  Globe2,
  Users,
  PieChart as PieIcon,
  Layers,
  CheckCircle2,
  TrendingUp,
  Cpu,
  ShieldCheck
} from 'lucide-react';

export const InteractiveDashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'storage' | 'analytics' | 'regions' | 'activity'>('storage');

  const regions = [
    { name: 'US East (N. Virginia)', code: 'us-east-1', latency: '12ms', status: 'Optimal' },
    { name: 'Europe (Frankfurt)', code: 'eu-central-1', latency: '24ms', status: 'Optimal' },
    { name: 'Asia Pacific (Mumbai)', code: 'ap-south-1', latency: '18ms', status: 'Optimal' },
    { name: 'Asia Pacific (Tokyo)', code: 'ap-northeast-1', latency: '28ms', status: 'Optimal' }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 inline-block">
          Interactive Live Console
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Next-Generation Enterprise Management Suite
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4">
          Experience real-time telemetry, presigned AWS S3 uploads, multi-region replication status, and RBAC control.
        </p>
      </div>

      {/* Main Floating Glass Dashboard Window */}
      <div className="glass-panel p-4 sm:p-6 rounded-3xl border border-white/10 shadow-2xl space-y-6 bg-slate-950/80">
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-xs font-mono text-slate-400 pl-2">cloudvault-x.enterprise.io/console</span>
          </div>

          <div className="flex gap-2 p-1 rounded-xl bg-slate-900 border border-white/10 text-xs font-semibold">
            {(['storage', 'analytics', 'regions', 'activity'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-lg capitalize transition-all ${
                  activeTab === tab ? 'bg-brand-500 text-white shadow-neon' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Grid Content */}
        {activeTab === 'storage' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Storage Capacity Gauge */}
            <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-4">
              <h4 className="text-xs font-bold text-white flex items-center justify-between">
                <span>Storage Vault Capacity</span>
                <span className="text-brand-400">35% Used</span>
              </h4>
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-brand-500 via-sky-400 to-emerald-400 w-[35%] rounded-full" />
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 pt-2 border-t border-white/5">
                <div>Used: <span className="text-white font-bold">18.4 GB</span></div>
                <div>Allocated: <span className="text-white font-bold">50.0 GB</span></div>
              </div>
            </div>

            {/* Quick Upload Dropzone */}
            <div className="glass-card p-5 rounded-2xl border border-dashed border-brand-500/40 flex flex-col items-center justify-center text-center space-y-2 cursor-pointer hover:bg-brand-500/5 transition-all">
              <Upload className="w-8 h-8 text-brand-400 animate-bounce" />
              <h4 className="text-xs font-bold text-white">AWS Direct S3 Dropzone</h4>
              <p className="text-[10px] text-slate-400">Drag files here to upload via presigned S3 URLs</p>
            </div>

            {/* Folder Tree */}
            <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-3">
              <h4 className="text-xs font-bold text-white flex items-center gap-2">
                <Folder className="w-4 h-4 text-brand-400" /> Active Workspace Folders
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2 rounded-lg bg-white/5 text-slate-200">
                  <span>/ Design Assets & 3D Models</span>
                  <span className="text-[10px] text-slate-500">24 files</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-white/5 text-slate-200">
                  <span>/ Quarterly Reports 2026</span>
                  <span className="text-[10px] text-slate-500">12 files</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-3">
              <h4 className="text-xs font-bold text-white flex items-center justify-between">
                <span>Monthly Bandwidth Consumption</span>
                <span className="text-emerald-400 text-[10px]">+18.2%</span>
              </h4>
              <div className="h-40 flex items-end justify-between gap-2 pt-6">
                {[45, 68, 89, 120, 154, 210, 245].map((val, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full bg-gradient-to-t from-brand-600 to-sky-400 rounded-t-md"
                      style={{ height: `${(val / 245) * 100}%` }}
                    />
                    <span className="text-[9px] text-slate-500">M{idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-3">
              <h4 className="text-xs font-bold text-white">Storage Heatmap & Category Distribution</h4>
              <div className="space-y-2 text-xs pt-2">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>Documents & PDFs (42%)</span>
                  <span>7.7 GB</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-400 w-[42%]" />
                </div>

                <div className="flex justify-between text-[11px] text-slate-300 pt-2">
                  <span>4K Video Footage (28%)</span>
                  <span>5.1 GB</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-400 w-[28%]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'regions' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {regions.map((r, i) => (
              <div key={i} className="glass-card p-4 rounded-2xl border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <Globe2 className="w-5 h-5 text-brand-400" />
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-bold">
                    {r.status}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white">{r.name}</h4>
                <p className="text-[10px] text-slate-400 font-mono">{r.code} • Latency {r.latency}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="space-y-2">
            {[
              { text: 'File "CloudVault_Architecture.pdf" downloaded via presigned URL', user: 'Alex Mercer', time: '2 mins ago' },
              { text: 'New share link created with bcrypt password protection', user: 'Sarah Connor', time: '14 mins ago' },
              { text: '2FA authentication completed successfully', user: 'Devon Miles', time: '1 hour ago' }
            ].map((act, i) => (
              <div key={i} className="p-3 rounded-xl glass-card border border-white/5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <Activity className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-slate-200">{act.text}</span>
                </div>
                <div className="text-right">
                  <span className="text-brand-300 font-semibold block text-[11px]">{act.user}</span>
                  <span className="text-[9px] text-slate-500">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
