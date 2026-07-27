import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Settings,
  Shield,
  User,
  Bell,
  Palette,
  Lock,
  CheckCircle2,
  Sun,
  Moon,
  Key,
  Puzzle,
  CreditCard,
  HelpCircle,
  Copy,
  Check,
  CheckCircle,
  ExternalLink,
  Plus
} from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';
import { useNotificationStore } from '../store/useNotificationStore';

export const SettingsPage: React.FC = () => {
  const location = useLocation();
  const { user } = useAuthStore();
  const { isDarkMode, toggleTheme } = useThemeStore();
  const { addToast } = useNotificationStore();

  const [name, setName] = useState(user?.name || 'Alex Mercer');
  const [email, setEmail] = useState(user?.email || 'alex.mercer@enterprise.io');
  const [twoFactor, setTwoFactor] = useState(user?.twoFactorEnabled ?? true);
  const [copiedKey, setCopiedKey] = useState(false);

  const activeTab = location.pathname.replace('/', '') || 'settings';

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(true);
    addToast({ type: 'success', title: 'API Key Copied', message: 'API secret token copied to clipboard.' });
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* Tab: API Keys */}
      {activeTab === 'api' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Key className="w-6 h-6 text-sky-400" /> API Keys & Developer SDK
            </h1>
            <p className="text-xs text-slate-400 mt-1">Manage API keys for programmatically requesting S3 presigned upload URLs.</p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white">Active Secret Keys</h3>
              <button
                onClick={() => addToast({ type: 'success', title: 'Key Generated', message: 'New secret key created.' })}
                className="px-3 py-1.5 rounded-xl bg-brand-500 text-white font-semibold text-xs flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Generate New Key
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl glass-card border border-white/5 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">Production S3 Direct SDK</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[9px] font-bold">Active</span>
                  </div>
                  <p className="text-xs font-mono text-slate-400 mt-1">cv_live_9f8a2b3c4d5e6f7a8b9c0d1e2f3a4b5c</p>
                </div>
                <button
                  onClick={() => handleCopyKey('cv_live_9f8a2b3c4d5e6f7a8b9c0d1e2f3a4b5c')}
                  className="px-3 py-1.5 rounded-xl glass-card text-xs font-mono text-brand-300 hover:text-white flex items-center gap-1"
                >
                  {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  Copy Secret
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Integrations */}
      {activeTab === 'integrations' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Puzzle className="w-6 h-6 text-purple-400" /> Ecosystem Integrations
            </h1>
            <p className="text-xs text-slate-400 mt-1">Connect your CloudVault X storage bucket to developer toolchains.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'GitHub Actions', desc: 'Deploy build artifacts straight to S3 buckets.', status: 'Connected' },
              { name: 'Slack Workspaces', desc: 'Get automated file share & download notifications.', status: 'Connected' },
              { name: 'Jira Software', desc: 'Attach S3 files directly to engineering tickets.', status: 'Available' },
              { name: 'Figma Cloud', desc: 'Export raw 3D assets to CloudVault folders.', status: 'Available' },
              { name: 'VS Code Extension', desc: 'Browse and edit remote code snippets.', status: 'Connected' },
              { name: 'Zapier Automation', desc: 'Trigger webhooks on S3 object uploads.', status: 'Available' }
            ].map((item, idx) => (
              <div key={idx} className="glass-card p-5 rounded-3xl border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-bold text-white">{item.name}</h3>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      item.status === 'Connected' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
                <button
                  onClick={() => addToast({ type: 'info', title: item.name, message: `${item.name} configuration opened.` })}
                  className="mt-4 w-full py-2 rounded-xl glass-panel text-xs font-semibold text-slate-200 hover:text-white flex items-center justify-center gap-1.5"
                >
                  <span>Configure Integration</span> <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Security */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Shield className="w-6 h-6 text-emerald-400" /> Security & Policy Enforcements
            </h1>
            <p className="text-xs text-slate-400 mt-1">Configure AWS IAM Role Matrices, KMS Key rotation, and 2FA policies.</p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
              <Lock className="w-4 h-4 text-emerald-400" /> Zero-Trust KMS Encryption
            </h3>
            <div className="flex items-center justify-between p-4 rounded-2xl glass-card border border-white/5">
              <div>
                <h4 className="text-xs font-semibold text-slate-200">AWS KMS Customer Managed Keys</h4>
                <p className="text-xs text-slate-400 mt-0.5">Encrypt S3 objects with hardware security module keys.</p>
              </div>
              <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
                ENFORCED
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Billing */}
      {activeTab === 'billing' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-amber-400" /> Billing & Enterprise Quota
            </h1>
            <p className="text-xs text-slate-400 mt-1">Manage active plan subscriptions, invoices, and AWS bandwidth usage.</p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Current Plan: Pro Team Vault</h3>
                <p className="text-xs text-slate-400">Renews on August 27, 2026 (£49.00 / month)</p>
              </div>
              <span className="px-3 py-1 rounded-xl bg-brand-500/20 text-brand-300 font-mono text-xs font-bold">
                ACTIVE
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Help */}
      {activeTab === 'help' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-sky-400" /> Enterprise Help & Documentation
            </h1>
            <p className="text-xs text-slate-400 mt-1">AWS SDK v3 guides, API reference docs, and 24/7 priority support.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-card p-5 rounded-3xl border border-white/10 space-y-2">
              <h3 className="text-sm font-bold text-white">S3 Presigned Ingestion SDK Guide</h3>
              <p className="text-xs text-slate-400">Learn how to request temporal PUT presigned URLs directly in Node.js & React.</p>
              <a href="#docs" className="text-xs font-semibold text-brand-400 hover:underline inline-flex items-center gap-1 mt-2">
                Read Guide <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="glass-card p-5 rounded-3xl border border-white/10 space-y-2">
              <h3 className="text-sm font-bold text-white">24/7 Cloud Engineer Support</h3>
              <p className="text-xs text-slate-400">Dedicated AWS solutions architect support for enterprise SLA contracts.</p>
              <button
                onClick={() => addToast({ type: 'success', title: 'Support Ticket Created', message: 'An AWS engineer will contact you shortly.' })}
                className="text-xs font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1 mt-2"
              >
                Open Ticket <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Default Tab: Settings / Profile */}
      {(activeTab === 'settings' || !['api', 'integrations', 'security', 'billing', 'help'].includes(activeTab)) && (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Settings className="w-6 h-6 text-brand-400" /> Account & System Settings
            </h1>
            <p className="text-xs text-slate-400 mt-1">Manage profile, 2FA security, theme preferences, and notifications.</p>
          </div>

          {/* Profile Form */}
          <form onSubmit={(e) => { e.preventDefault(); addToast({ type: 'success', title: 'Profile Saved', message: 'Updated account details.' }); }} className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
              <User className="w-4 h-4 text-brand-400" /> Profile Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Work Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button type="submit" className="px-5 py-2 rounded-xl bg-brand-500 text-white font-semibold text-xs shadow-neon">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
