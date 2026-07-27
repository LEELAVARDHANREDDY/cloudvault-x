import React from 'react';
import { motion } from 'framer-motion';
import {
  HardDrive,
  Activity,
  Database,
  FileText,
  Folder,
  Users,
  Zap,
  Globe
} from 'lucide-react';

export const StatsStrip: React.FC = () => {
  const stats = [
    { label: 'Total Storage', value: '2.0 TB', icon: HardDrive, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Storage Used', value: '18.4 GB', icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Available Storage', value: '1.98 TB', icon: Database, color: 'text-sky-400', bg: 'bg-sky-500/10' },
    { label: 'Total Files', value: '142', icon: FileText, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: 'Folders', value: '18', icon: Folder, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { label: 'Users', value: '24', icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { label: 'API Requests/Day', value: '14.2K', icon: Zap, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { label: 'Bandwidth/Month', value: '102.5 GB', icon: Globe, color: 'text-rose-400', bg: 'bg-rose-500/10' }
  ];

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-16 relative z-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-card p-4 sm:p-6 rounded-[24px] border border-white/10 shadow-2xl bg-[#0B1023]/90"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/5">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`flex items-center gap-3.5 ${
                  idx !== 0 ? 'sm:pl-4 pt-3 sm:pt-0' : ''
                }`}
              >
                <div className={`p-2.5 rounded-2xl ${item.bg} border border-white/5 shrink-0`}>
                  <Icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div className="min-w-0">
                  <div className="text-base sm:text-lg font-extrabold text-white font-mono leading-none tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium truncate mt-1">
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
