import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  HardDrive,
  Clock,
  Users,
  Star,
  Folder,
  Layers,
  Film,
  Trash2,
  BarChart3,
  Activity,
  Bell,
  Key,
  Puzzle,
  ShieldAlert,
  ShieldCheck,
  CreditCard,
  Settings,
  HelpCircle,
  Cloud,
  ChevronDown,
  LogOut,
  UploadCloud,
  ChevronLeft,
  ChevronRight,
  Building2,
  Sparkles
} from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useFileStore } from '../store/useFileStore';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenHelp: () => void;
  onOpenFeedback: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [workspace, setWorkspace] = useState('Acme Corp Enterprise Vault');
  const [showWorkspaceMenu, setShowWorkspaceMenu] = useState(false);

  const { user, logout } = useAuthStore();
  const { setActiveTab } = useFileStore();
  const navigate = useNavigate();

  const workspaces = [
    { name: 'Acme Corp Enterprise Vault', plan: 'Enterprise AWS', id: 'ws-1' },
    { name: 'Personal Engineering Storage', plan: 'Pro Vault', id: 'ws-2' }
  ];

  const mainNav = [
    { label: 'Dashboard Home', icon: LayoutDashboard, id: 'dashboard', path: '/dashboard' },
    { label: 'My Files', icon: HardDrive, id: 'my-files', path: '/files' },
    { label: 'Recent Uploads', icon: Clock, id: 'recent', path: '/recent' },
    { label: 'Shared with Me', icon: Users, id: 'shared', path: '/shared' },
    { label: 'Starred Vault', icon: Star, id: 'starred', path: '/starred' },
    { label: 'Folders Hierarchy', icon: Folder, id: 'folders', path: '/folders' },
    { label: 'Collections', icon: Layers, id: 'collections', path: '/collections' },
    { label: 'Media Library', icon: Film, id: 'media', path: '/media' },
    { label: 'Trash Bin', icon: Trash2, id: 'trash', path: '/trash' }
  ];

  const telemetryNav = [
    { label: 'Storage Analytics', icon: BarChart3, id: 'analytics', path: '/analytics' },
    { label: 'Activity Timeline', icon: Activity, id: 'activity', path: '/activity' },
    { label: 'Notifications', icon: Bell, id: 'notifications', path: '/notifications' }
  ];

  const developerAdminNav = [
    { label: 'API Keys & SDK', icon: Key, id: 'api-keys', path: '/api' },
    { label: 'Integrations', icon: Puzzle, id: 'integrations', path: '/integrations' },
    { label: 'Admin Control Panel', icon: ShieldAlert, id: 'admin', path: '/admin' },
    { label: 'Security & Compliance', icon: ShieldCheck, id: 'security', path: '/security' },
    { label: 'Billing & Plan', icon: CreditCard, id: 'billing', path: '/billing' },
    { label: 'System Settings', icon: Settings, id: 'settings', path: '/settings' },
    { label: 'Help Center', icon: HelpCircle, id: 'help', path: '/help' }
  ];

  // Storage calculation
  const usedStorageBytes = user?.usedStorage || 18790481920;
  const limitBytes = user?.storageLimit || 53687091200;
  const usedGB = (usedStorageBytes / (1024 * 1024 * 1024)).toFixed(1);
  const limitGB = (limitBytes / (1024 * 1024 * 1024)).toFixed(0);
  const percentage = Math.min(100, Math.round((usedStorageBytes / limitBytes) * 100));

  return (
    <aside
      className={`fixed lg:sticky top-0 left-0 z-40 h-screen glass-panel border-r border-white/10 flex flex-col justify-between p-4 transition-all duration-300 bg-[#050816]/95 pointer-events-auto ${
        collapsed ? 'w-20' : 'w-72'
      } ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
    >
      <div className="flex flex-col gap-5 overflow-y-auto pr-1">
        {/* Header & Logo */}
        <div className="flex items-center justify-between">
          <NavLink to="/dashboard" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-sky-400 p-0.5 shadow-neon">
              <div className="w-full h-full bg-[#050816] rounded-[10px] flex items-center justify-center">
                <Cloud className="w-5 h-5 text-brand-400" />
              </div>
            </div>
            {!collapsed && (
              <div>
                <span className="text-base font-bold text-white tracking-tight flex items-center gap-1">
                  CloudVault <span className="text-brand-400 font-extrabold">X</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold block -mt-1">
                  ENTERPRISE S3
                </span>
              </div>
            )}
          </NavLink>

          {/* Collapse Button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-xl glass-card text-slate-400 hover:text-white transition-colors"
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Workspace Switcher */}
        {!collapsed && (
          <div className="relative">
            <button
              onClick={() => setShowWorkspaceMenu(!showWorkspaceMenu)}
              className="w-full p-2.5 rounded-xl glass-card border border-white/10 hover:border-brand-500/40 flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Building2 className="w-4 h-4 text-brand-400 shrink-0" />
                <div className="text-left min-w-0">
                  <p className="text-xs font-bold text-white truncate">{workspace}</p>
                  <p className="text-[9px] text-emerald-400 font-mono">AWS Enterprise Dedicated</p>
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>

            {showWorkspaceMenu && (
              <div className="absolute left-0 right-0 mt-2 glass-panel rounded-xl border border-white/10 shadow-2xl py-1 z-50">
                {workspaces.map((ws) => (
                  <button
                    key={ws.id}
                    onClick={() => {
                      setWorkspace(ws.name);
                      setShowWorkspaceMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs transition-colors ${
                      workspace === ws.name ? 'text-brand-400 font-bold bg-white/5' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <p className="font-semibold text-white">{ws.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">{ws.plan}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Quick Upload Button */}
        {!collapsed && (
          <button
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.multiple = true;
              input.click();
            }}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-sky-400 text-white font-bold text-xs shadow-neon hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <UploadCloud className="w-4 h-4" /> Quick S3 Upload
          </button>
        )}

        {/* Navigation Sections */}
        <div className="space-y-4">
          {/* Main Workspace Section */}
          <div className="space-y-1">
            {!collapsed && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3">
                Workspace
              </span>
            )}
            {mainNav.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={() => {
                    setActiveTab(item.id);
                    onClose();
                  }}
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all group ${
                      isActive
                        ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30 shadow-sm'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                    }`
                  }
                  title={collapsed ? item.label : undefined}
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-brand-400' : 'text-slate-400'}`} />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Telemetry Section */}
          <div className="space-y-1 pt-2 border-t border-white/10">
            {!collapsed && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3">
                Telemetry & Insights
              </span>
            )}
            {telemetryNav.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={() => {
                    setActiveTab(item.id);
                    onClose();
                  }}
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all group ${
                      isActive
                        ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30 shadow-sm'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                    }`
                  }
                  title={collapsed ? item.label : undefined}
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-brand-400' : 'text-slate-400'}`} />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Developer & Admin Section */}
          <div className="space-y-1 pt-2 border-t border-white/10">
            {!collapsed && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" /> Admin & Developer
              </span>
            )}
            {developerAdminNav.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={() => {
                    setActiveTab(item.id);
                    onClose();
                  }}
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all group ${
                      isActive
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-sm'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                    }`
                  }
                  title={collapsed ? item.label : undefined}
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>

      {/* Storage Ring & Profile Card */}
      {!collapsed && (
        <div className="pt-4 border-t border-white/10 space-y-3">
          {/* Storage Capacity Bar */}
          <div className="glass-card p-3 rounded-xl border border-white/10 space-y-1.5">
            <div className="flex justify-between items-center text-[11px] font-semibold">
              <span className="text-slate-300">AWS Vault Storage</span>
              <span className="text-brand-400">{percentage}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-brand-500 via-sky-400 to-emerald-400 rounded-full" style={{ width: `${percentage}%` }} />
            </div>
            <p className="text-[10px] text-slate-400 flex justify-between">
              <span>{usedGB} GB Used</span>
              <span>{limitGB} GB Limit</span>
            </p>
          </div>

          {/* Profile Card */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                alt={user?.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-brand-500/50"
              />
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-white truncate">{user?.name || 'Alex Mercer'}</h4>
                <p className="text-[10px] text-slate-400 truncate">{user?.email || 'alex@enterprise.io'}</p>
              </div>
            </div>
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};
