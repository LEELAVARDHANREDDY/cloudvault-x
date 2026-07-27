import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, ShieldCheck, HardDrive, Share2, CheckCheck, Trash2, X } from 'lucide-react';
import { useNotificationStore } from '../store/useNotificationStore';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ isOpen, onClose }) => {
  const { notifications, markAsRead, clearAllNotifications } = useNotificationStore();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          className="w-full max-w-md h-full glass-panel border-l border-white/10 p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-brand-400" />
                <h3 className="text-base font-bold text-white">Notifications Hub</h3>
              </div>
              <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 max-h-[calc(100vh-180px)] overflow-y-auto pr-1">
              {notifications.length > 0 ? (
                notifications.map((item) => {
                  const icon =
                    item.type === 'security' ? (
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    ) : item.type === 'storage' ? (
                      <HardDrive className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Share2 className="w-4 h-4 text-brand-400" />
                    );

                  return (
                    <div
                      key={item.id}
                      onClick={() => markAsRead(item.id)}
                      className={`p-3.5 rounded-xl glass-card transition-all cursor-pointer border ${
                        item.isRead ? 'border-white/5 opacity-75' : 'border-brand-500/30 shadow-neon'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-white/5">{icon}</div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-slate-100 flex items-center justify-between">
                            <span>{item.title}</span>
                            <span className="text-[10px] text-slate-500">{item.timestamp}</span>
                          </h4>
                          <p className="text-xs text-slate-400 mt-1">{item.message}</p>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 text-slate-500 text-xs">
                  No unread notifications at this time.
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-between">
            <button
              onClick={clearAllNotifications}
              className="text-xs text-slate-400 hover:text-rose-400 flex items-center gap-1.5 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All
            </button>
            <span className="text-[11px] text-slate-500">System Log Active</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
