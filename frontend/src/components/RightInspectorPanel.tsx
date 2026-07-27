import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  FileText,
  Lock,
  Globe,
  HardDrive,
  User,
  Shield,
  Download,
  Share2,
  Clock,
  History,
  Copy,
  Check,
  Tag,
  Key
} from 'lucide-react';
import { CloudFile, useFileStore } from '../store/useFileStore';
import { useNotificationStore } from '../store/useNotificationStore';

interface RightInspectorPanelProps {
  file: CloudFile | null;
  onClose: () => void;
}

export const RightInspectorPanel: React.FC<RightInspectorPanelProps> = ({ file, onClose }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'versions' | 'history'>('details');
  const [copiedKey, setCopiedKey] = useState(false);
  const { toggleStar, setShareModalFile } = useFileStore();
  const { addToast } = useNotificationStore();

  if (!file) return null;

  const handleCopyS3Key = () => {
    navigator.clipboard.writeText(file.s3Key);
    setCopiedKey(true);
    addToast({
      type: 'success',
      title: 'S3 Key Copied',
      message: 'AWS S3 object key copied to clipboard.'
    });
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <AnimatePresence>
      <motion.aside
        initial={{ x: 380, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 380, opacity: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 350 }}
        className="w-96 glass-panel border-l border-white/10 h-screen fixed right-0 top-0 z-30 flex flex-col justify-between p-5 overflow-y-auto shadow-2xl bg-[#050816]/95"
      >
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Shield className="w-4 h-4 text-brand-400" /> Asset Inspector
            </h3>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Preview Thumbnail Box */}
          <div className="w-full h-44 rounded-2xl bg-slate-900/90 border border-white/10 flex flex-col items-center justify-center p-4 relative overflow-hidden group">
            {file.category === 'image' && file.url ? (
              <img src={file.url} alt={file.name} className="w-full h-full object-cover rounded-xl" />
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="p-3 rounded-2xl bg-brand-500/20 text-brand-400 border border-brand-500/30">
                  <FileText className="w-8 h-8" />
                </div>
                <span className="text-xs font-mono font-semibold text-slate-200">{file.mimeType}</span>
              </div>
            )}
          </div>

          {/* File Name & Main Metadata */}
          <div>
            <h4 className="text-sm font-bold text-white truncate">{file.name}</h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 font-mono text-[10px] font-bold">
                {file.version}
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold flex items-center gap-1">
                <Lock className="w-3 h-3" /> {file.encryption}
              </span>
              <span className="text-[11px] text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
          </div>

          {/* Tab Sub-Nav */}
          <div className="flex gap-1 p-1 rounded-xl bg-slate-900 border border-white/10 text-xs font-semibold">
            {(['details', 'versions', 'history'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-1 rounded-lg capitalize transition-all ${
                  activeTab === tab ? 'bg-brand-500 text-white shadow-neon' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'details' && (
            <div className="space-y-3 text-xs">
              {/* Owner Card */}
              <div className="p-3 rounded-xl glass-card border border-white/5 flex items-center gap-3">
                <img src={file.ownerAvatar} alt={file.ownerName} className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <p className="text-[10px] text-slate-400">Asset Owner</p>
                  <p className="font-semibold text-white">{file.ownerName}</p>
                </div>
              </div>

              {/* AWS S3 Attributes */}
              <div className="p-3.5 rounded-xl glass-card border border-white/5 space-y-2">
                <h5 className="font-bold text-slate-200 text-[11px] uppercase tracking-wider">AWS Infrastructure</h5>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">AWS Region:</span>
                  <span className="font-mono text-sky-400 font-semibold">{file.awsRegion}</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">S3 Bucket:</span>
                  <span className="font-mono text-slate-200">{file.s3Bucket}</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Presigned Stream:</span>
                  <span className="text-emerald-400 font-semibold">Active</span>
                </div>
                <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                  <span className="text-slate-400 text-[10px]">S3 Object Key:</span>
                  <button
                    onClick={handleCopyS3Key}
                    className="text-[10px] text-brand-400 hover:underline flex items-center gap-1 font-mono"
                  >
                    {copiedKey ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    Copy Key
                  </button>
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Tags</span>
                <div className="flex flex-wrap gap-1.5">
                  {file.tags.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-lg bg-white/5 text-slate-300 text-[10px] font-mono">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'versions' && (
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl glass-card border border-brand-500/30 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white flex items-center gap-1.5">
                    {file.version} <span className="text-[9px] px-1.5 py-0.2 rounded bg-brand-500 text-white font-mono">Current</span>
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Updated by {file.ownerName} • {file.updatedAt}</p>
                </div>
                <button className="text-brand-400 hover:underline text-[10px]">Restore</button>
              </div>

              <div className="p-3 rounded-xl glass-card border border-white/5 flex items-center justify-between text-slate-400">
                <div>
                  <span className="font-bold text-slate-300">v2.3</span>
                  <p className="text-[10px] text-slate-500 mt-0.5">Updated 5 days ago</p>
                </div>
                <button className="text-slate-400 hover:text-white text-[10px]">Rollback</button>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl glass-card border border-white/5 flex items-center gap-2">
                <Download className="w-3.5 h-3.5 text-brand-400" />
                <div>
                  <p className="text-slate-200 font-semibold">Downloaded via Presigned URL</p>
                  <p className="text-[10px] text-slate-500">Total downloads: {file.downloadCount}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-white/10 flex items-center gap-2">
          <button
            onClick={() => setShareModalFile(file)}
            className="flex-1 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-neon flex items-center justify-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" /> Share Asset
          </button>
          <button
            onClick={() => toggleStar(file.id)}
            className="p-2 rounded-xl glass-card text-slate-300 hover:text-amber-400"
          >
            <Shield className="w-4 h-4" />
          </button>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
};
