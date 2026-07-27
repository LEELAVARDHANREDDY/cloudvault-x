import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cloud, Lock, Mail, ArrowRight, Github, Chrome, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useNotificationStore } from '../store/useNotificationStore';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('alex.mercer@enterprise.io');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);

  const { loginSuccess } = useAuthStore();
  const { addToast } = useNotificationStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginSuccess(
      {
        id: 'usr_demo_101',
        name: 'Alex Mercer',
        email,
        role: 'super_admin',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
        storageLimit: 53687091200,
        usedStorage: 18790481920,
        fileCount: 142,
        folderCount: 18,
        twoFactorEnabled: true
      },
      'jwt_token_demo_alex_mercer_2026'
    );

    addToast({
      type: 'success',
      title: 'Authenticated Successfully',
      message: 'Welcome back, Alex. Enterprise S3 Vault unlocked.'
    });

    navigate('/dashboard');
  };

  const handleOAuth = (provider: string) => {
    addToast({
      type: 'info',
      title: `${provider} OAuth Initiated`,
      message: 'Verifying SSO security ticket...'
    });
    setTimeout(() => {
      loginSuccess(
        {
          id: 'usr_oauth_202',
          name: 'Alex Mercer (OAuth)',
          email: 'alex.oauth@enterprise.io',
          role: 'admin',
          storageLimit: 53687091200,
          usedStorage: 12400000000,
          fileCount: 45,
          folderCount: 6,
          twoFactorEnabled: false
        },
        'jwt_token_oauth_demo'
      );
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-panel rounded-3xl border border-white/10 shadow-2xl p-8 relative z-10"
      >
        {/* Brand */}
        <div className="flex flex-col items-center text-center mb-8">
          <Link to="/" className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-sky-400 flex items-center justify-center shadow-neon mb-3">
            <Cloud className="w-7 h-7 text-white" />
          </Link>
          <h2 className="text-2xl font-bold text-white tracking-tight">Sign In to CloudVault X</h2>
          <p className="text-xs text-slate-400 mt-1">Access your enterprise AWS S3 storage platform</p>
        </div>

        {/* OAuth SSO Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={() => handleOAuth('Google')}
            className="flex items-center justify-center gap-2 py-2.5 rounded-xl glass-card hover:border-brand-500/50 text-xs font-semibold text-slate-200 transition-all"
          >
            <Chrome className="w-4 h-4 text-rose-400" /> Google SSO
          </button>
          <button
            onClick={() => handleOAuth('GitHub')}
            className="flex items-center justify-center gap-2 py-2.5 rounded-xl glass-card hover:border-brand-500/50 text-xs font-semibold text-slate-200 transition-all"
          >
            <Github className="w-4 h-4 text-white" /> GitHub SSO
          </button>
        </div>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">or login with email</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-300">Password</label>
              <button type="button" className="text-[11px] text-brand-400 hover:underline">Forgot password?</button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-white/20 text-brand-500"
              />
              <span>Remember this session</span>
            </label>
            <span className="text-[11px] text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 2FA Active
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-sky-400 text-white font-bold text-xs shadow-neon hover:opacity-95 transition-all flex items-center justify-center gap-2 mt-6"
          >
            Unlock Workspace Vault <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 mt-6">
          Don't have an enterprise account?{' '}
          <Link to="/signup" className="text-brand-400 font-semibold hover:underline">
            Register here
          </Link>
        </p>
      </motion.div>
    </div>
  );
};
