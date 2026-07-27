import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Command, Keyboard } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Ctrl + K', desc: 'Open Command Palette Search' },
    { key: 'Ctrl + U', desc: 'Trigger Quick File Upload' },
    { key: 'Ctrl + B', desc: 'Toggle Dark / Light Theme Mode' },
    { key: 'ESC', desc: 'Close any active modal or drawer' },
    { key: 'Delete', desc: 'Move selected file to Trash Bin' }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md glass-panel rounded-2xl border border-white/10 shadow-2xl overflow-hidden p-6"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-brand-500/20 border border-brand-500/30">
                <Keyboard className="w-5 h-5 text-brand-400" />
              </div>
              <h3 className="text-sm font-bold text-white">Keyboard Shortcuts</h3>
            </div>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-4 space-y-2">
            {shortcuts.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-xl glass-card text-xs">
                <span className="text-slate-300">{item.desc}</span>
                <kbd className="px-2.5 py-1 rounded bg-white/10 text-brand-300 font-mono font-semibold">
                  {item.key}
                </kbd>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-brand-500 text-white font-semibold text-xs shadow-neon"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
