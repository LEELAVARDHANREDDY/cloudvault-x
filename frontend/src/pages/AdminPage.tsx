import React, { useState } from 'react';
import {
  ShieldAlert,
  Users,
  HardDrive,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Search,
  Sliders,
  Sparkles,
  Server
} from 'lucide-react';
import { useNotificationStore } from '../store/useNotificationStore';

export const AdminPage: React.FC = () => {
  const { addToast } = useNotificationStore();
  const [search, setSearch] = useState('');

  const [usersList, setUsersList] = useState([
    {
      id: 'usr-1',
      name: 'Alex Mercer',
      email: 'alex.mercer@enterprise.io',
      role: 'super_admin',
      storageLimitGB: 50,
      usedGB: 18.4,
      status: 'active'
    },
    {
      id: 'usr-2',
      name: 'Sarah Connor',
      email: 'sarah.connor@cyberdyne.io',
      role: 'admin',
      storageLimitGB: 100,
      usedGB: 45.2,
      status: 'active'
    },
    {
      id: 'usr-3',
      name: 'Devon Miles',
      email: 'devon@knight.com',
      role: 'user',
      storageLimitGB: 20,
      usedGB: 12.8,
      status: 'active'
    },
    {
      id: 'usr-4',
      name: 'Michael Knight',
      email: 'michael@knight.com',
      role: 'user',
      storageLimitGB: 50,
      usedGB: 2.1,
      status: 'suspended'
    }
  ]);

  const auditLogs = [
    {
      id: 'log-101',
      user: 'alex.mercer@enterprise.io',
      action: 'QUOTA_INCREASED',
      details: 'Updated Sarah Connor storage limit to 100GB',
      time: '10 mins ago',
      severity: 'medium'
    },
    {
      id: 'log-102',
      user: 'sarah.connor@cyberdyne.io',
      action: '2FA_VERIFIED',
      details: 'Successful TOTP authentication from 192.168.1.42',
      time: '1 hour ago',
      severity: 'low'
    },
    {
      id: 'log-103',
      user: 'system',
      action: 'AWS_S3_HEALTH_CHECK',
      details: 'S3 Bucket latency 24ms • Encryption Key Validated',
      time: '2 hours ago',
      severity: 'low'
    }
  ];

  const handleUpdateQuota = (userId: string, newQuota: number) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, storageLimitGB: newQuota } : u))
    );
    addToast({
      type: 'success',
      title: 'Quota Updated',
      message: `User storage quota adjusted to ${newQuota} GB.`
    });
  };

  const handleToggleStatus = (userId: string) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u))
    );
    addToast({
      type: 'warning',
      title: 'Account Status Changed',
      message: `User account status updated.`
    });
  };

  const filteredUsers = usersList.filter(
    (u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-amber-400" /> Enterprise Admin Control Panel
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage user quotas, roles, RBAC matrix, and audit compliance logs.</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 rounded-xl glass-panel border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <Server className="w-4 h-4 text-emerald-400" /> AWS EC2 & S3 Status: OPERATIONAL
          </span>
        </div>
      </div>

      {/* Admin Quick Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
            <Users className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Total Enterprise Users</span>
            <span className="text-xl font-extrabold text-white">{usersList.length} Accounts</span>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center">
            <HardDrive className="w-6 h-6 text-brand-400" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Allocated S3 Storage</span>
            <span className="text-xl font-extrabold text-white">220 GB Total</span>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
            <Activity className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Audit Events Today</span>
            <span className="text-xl font-extrabold text-white">1,482 Logs</span>
          </div>
        </div>
      </div>

      {/* Search & User Table */}
      <div className="glass-panel rounded-3xl border border-white/10 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-brand-400" /> User Directory & Quotas
          </h3>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search user name or email..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-semibold uppercase text-[10px]">
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">S3 Usage</th>
                <th className="py-3 px-4">Quota (GB)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-semibold text-white">
                    {u.name}
                    <span className="block text-[10px] text-slate-400 font-normal">{u.email}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-brand-500/20 text-brand-300 font-mono text-[10px] uppercase font-bold">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 px-4">{u.usedGB} GB</td>
                  <td className="py-3 px-4">
                    <select
                      value={u.storageLimitGB}
                      onChange={(e) => handleUpdateQuota(u.id, Number(e.target.value))}
                      className="bg-slate-900 border border-white/10 rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
                    >
                      <option value="20">20 GB</option>
                      <option value="50">50 GB</option>
                      <option value="100">100 GB</option>
                      <option value="500">500 GB</option>
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        u.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => handleToggleStatus(u.id)}
                      className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
                    >
                      {u.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Logs Stream */}
      <div className="glass-panel rounded-3xl border border-white/10 p-6 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" /> Audit Log Feed
        </h3>

        <div className="space-y-2">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-3.5 rounded-xl glass-card border border-white/5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-brand-400" />
                <div>
                  <span className="font-semibold text-slate-200">{log.action}</span>
                  <p className="text-slate-400 text-[11px] mt-0.5">{log.details}</p>
                </div>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
