import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Bell,
  MessageSquare,
  Sun,
  Moon,
  Command,
  UploadCloud,
  Menu,
  ShieldCheck,
  Zap,
  Globe,
  User,
  LogOut,
  Settings,
  ChevronDown
} from 'lucide-react';
import { useThemeStore } from '../store/useThemeStore';
import { useNotificationStore } from '../store/useNotificationStore';
import { useFileStore } from '../store/useFileStore';
import { useAuthStore } from '../store/useAuthStore';

interface HeaderProps {
  onOpenCommandPalette: () => void;
  onOpenNotifications: () => void;
  onOpenUploadModal: () => void;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCommandPalette,
  onOpenNotifications,
  onOpenUploadModal,
  onToggleSidebar
}) => {
  const { isDarkMode, toggleTheme } = useThemeStore();
  const { notifications } = useNotificationStore();
  const { currentFolderPath } = useFileStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <header className="sticky top-0 z-20 glass-panel border-b border-white/10 px-4 sm:px-6 py-3 flex items-center justify-between gap-4 bg-[#050816]/90">
      {/* Left: Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl glass-card text-slate-300 hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Workspace Breadcrumbs */}
        <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-300">
          <ShieldCheck className="w-4 h-4 text-brand-400" />
          {currentFolderPath.map((item, idx) => (
            <React.Fragment key={item.name + idx}>
              {idx > 0 && <span className="text-slate-600">/</span>}
              <span className={idx === currentFolderPath.length - 1 ? 'text-white font-bold' : 'text-slate-400'}>
                {item.name}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Center: Global Search Trigger (Ctrl+K Command Palette) */}
      <button
        onClick={onOpenCommandPalette}
        className="hidden md:flex items-center gap-3 px-4 py-2 rounded-xl glass-card hover:border-brand-500/40 text-slate-400 text-xs w-80 transition-all"
      >
        <Search className="w-4 h-4 text-slate-400" />
        <span className="flex-1 text-left">Search files, S3 keys, tags...</span>
        <kbd className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-slate-300 flex items-center gap-0.5">
          <Command className="w-3 h-3" /> K
        </kbd>
      </button>

      {/* Right: Actions */}
      <div className="flex items-center gap-2.5">
        {/* Upgrade Plan Button */}
        <button
          onClick={() => navigate('/settings?tab=billing')}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-bold text-xs shadow-lg hover:scale-105 transition-all"
        >
          <Zap className="w-3.5 h-3.5 text-amber-400" /> Upgrade Plan
        </button>

        {/* Messages */}
        <button
          onClick={onOpenNotifications}
          className="p-2 rounded-xl glass-card text-slate-300 hover:text-white transition-colors"
          title="Team Messages"
        >
          <MessageSquare className="w-4 h-4" />
        </button>

        {/* Notifications Bell */}
        <button
          onClick={onOpenNotifications}
          className="relative p-2 rounded-xl glass-card text-slate-300 hover:text-white transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-400 animate-ping" />}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl glass-card hover:bg-white/10 text-slate-300 transition-colors"
          title="Toggle Theme"
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
        </button>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1.5 rounded-xl glass-card hover:border-brand-500/40 transition-all"
          >
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
              alt={user?.name}
              className="w-7 h-7 rounded-full object-cover"
            />
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 glass-panel rounded-2xl border border-white/10 shadow-2xl py-2 z-50">
              <div className="px-3 py-2 border-b border-white/10 mb-1">
                <p className="text-xs font-bold text-white truncate">{user?.name}</p>
                <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
              </div>
              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  navigate('/settings');
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-2"
              >
                <Settings className="w-3.5 h-3.5 text-slate-400" /> Account Settings
              </button>
              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  logout();
                  navigate('/login');
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-rose-400 hover:bg-white/5 flex items-center gap-2"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
