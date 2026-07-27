import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, HelpCircle, Shield, Cloud, Server, Lock, BookOpen } from 'lucide-react';

interface HelpCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpCenterModal: React.FC<HelpCenterModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const faqs = [
    {
      q: 'How does CloudVault X interface with AWS S3?',
      a: 'CloudVault X utilizes AWS SDK v3 with fine-grained IAM policy scoping and presigned temporal URLs for end-to-end client direct S3 uploads/downloads without proxy bottleneck.'
    },
    {
      q: 'Are shared links password protected?',
      a: 'Yes, every shared link can be enforced with bcrypt password verification, dynamic expiration dates, and hard download count limits.'
    },
    {
      q: 'How is 2FA two-factor security handled?',
      a: 'Users can activate TOTP authenticator app tokens or OTP email verification in Profile Settings.'
    }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-2xl glass-panel rounded-2xl border border-white/10 shadow-2xl overflow-hidden p-6"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-brand-500/20 border border-brand-500/30">
                <HelpCircle className="w-5 h-5 text-brand-400" />
              </div>
              <h3 className="text-sm font-bold text-white">Help Center & AWS S3 Architecture</h3>
            </div>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-4 space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            {faqs.map((faq, i) => (
              <div key={i} className="p-4 rounded-xl glass-card border border-white/5 space-y-1">
                <h4 className="text-xs font-semibold text-slate-100 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-brand-400" /> {faq.q}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed pl-5.5">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-brand-500 text-white font-semibold text-xs shadow-neon"
            >
              Got it
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
