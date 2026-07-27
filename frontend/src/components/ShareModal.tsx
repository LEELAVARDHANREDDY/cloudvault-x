import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { X, Lock, Link2, Copy, Check, Calendar, Download, QrCode, Shield } from 'lucide-react';
import { CloudFile, CloudFolder } from '../store/useFileStore';
import { useNotificationStore } from '../store/useNotificationStore';

interface ShareModalProps {
  item: CloudFile | CloudFolder | null;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ item, onClose }) => {
  const [password, setPassword] = useState('');
  const [hasPassword, setHasPassword] = useState(false);
  const [expiresInDays, setExpiresInDays] = useState('7');
  const [maxDownloads, setMaxDownloads] = useState('');
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'link' | 'qr'>('link');

  const { addToast } = useNotificationStore();

  if (!item) return null;

  const mockShareUrl = `https://cloudvault-x.io/share/sh_${item.id.replace(/[^a-zA-Z0-9]/g, '')}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(mockShareUrl);
    setCopied(true);
    addToast({
      type: 'success',
      title: 'Link Copied',
      message: 'Share URL copied to clipboard.'
    });
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-lg glass-panel rounded-2xl border border-white/10 shadow-2xl overflow-hidden p-6"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-brand-500/20 border border-brand-500/30">
                <Link2 className="w-5 h-5 text-brand-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Share Secure Vault Asset</h3>
                <p className="text-xs text-slate-400 truncate max-w-xs">{item.name}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sub Navigation */}
          <div className="flex gap-2 my-4 p-1 rounded-xl bg-slate-900/60 border border-white/5">
            <button
              onClick={() => setActiveTab('link')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                activeTab === 'link' ? 'bg-brand-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" /> Secure Link
            </button>
            <button
              onClick={() => setActiveTab('qr')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                activeTab === 'qr' ? 'bg-brand-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <QrCode className="w-3.5 h-3.5" /> QR Code
            </button>
          </div>

          {activeTab === 'link' ? (
            <div className="space-y-4">
              {/* Generated Share Link Box */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Share Link</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={mockShareUrl}
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none"
                  />
                  <button
                    onClick={handleCopy}
                    className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold shadow-neon flex items-center gap-1.5"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* Password Protection Toggle */}
              <div className="p-3.5 rounded-xl glass-card border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <Lock className="w-4 h-4 text-amber-400" /> Password Protection
                  </div>
                  <input
                    type="checkbox"
                    checked={hasPassword}
                    onChange={(e) => setHasPassword(e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-900 border-white/20 text-brand-500 focus:ring-0"
                  />
                </div>
                {hasPassword && (
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter security access password..."
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                  />
                )}
              </div>

              {/* Expiration & Limits */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-medium text-slate-400 mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-sky-400" /> Expiration
                  </label>
                  <select
                    value={expiresInDays}
                    onChange={(e) => setExpiresInDays(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="1">1 Day</option>
                    <option value="7">7 Days</option>
                    <option value="30">30 Days</option>
                    <option value="never">Never Expire</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-400 mb-1 flex items-center gap-1">
                    <Download className="w-3.5 h-3.5 text-indigo-400" /> Download Limit
                  </label>
                  <input
                    type="number"
                    value={maxDownloads}
                    onChange={(e) => setMaxDownloads(e.target.value)}
                    placeholder="Unlimited"
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="p-4 rounded-2xl bg-white shadow-2xl border-4 border-brand-500">
                <QRCodeSVG value={mockShareUrl} size={180} />
              </div>
              <p className="text-xs text-slate-400 mt-4 max-w-xs">
                Scan this encrypted QR code with any mobile device to directly access or download this asset.
              </p>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
