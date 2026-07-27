import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Send, ShieldCheck, Github, Twitter, Linkedin, MessageSquare, ArrowUp } from 'lucide-react';
import { useNotificationStore } from '../../store/useNotificationStore';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const { addToast } = useNotificationStore();

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    addToast({
      type: 'success',
      title: 'Subscribed to CloudVault Digest',
      message: 'You will receive monthly AWS security & cloud architecture updates.'
    });
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-white/10 pt-16 pb-12 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-sky-400 p-0.5 shadow-neon">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-brand-400" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                CLOUDVAULT <span className="text-brand-400 font-extrabold">X</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Enterprise Cloud Storage Platform Powered by AWS S3. Architected for military-grade security, presigned S3 URL ingestion, and high-performance developer integration.
            </p>

            {/* Newsletter */}
            <form onSubmit={handleNewsletter} className="space-y-2 pt-2 max-w-sm">
              <label className="text-xs font-bold text-white block">Subscribe to Enterprise Security Insights</label>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
                <button type="submit" className="px-4 py-2 rounded-xl bg-brand-500 text-white font-bold text-xs shadow-neon flex items-center gap-1">
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Product & Platform</h4>
            <ul className="space-y-2 text-slate-400 font-medium">
              <li><a href="#features" className="hover:text-white transition-colors">AWS S3 Direct Stream</a></li>
              <li><a href="#architecture" className="hover:text-white transition-colors">Presigned Token Engine</a></li>
              <li><a href="#security" className="hover:text-white transition-colors">Zero-Knowledge AES-256</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Enterprise Pricing</a></li>
              <li><Link to="/analytics" className="hover:text-white transition-colors">Chart.js Analytics</Link></li>
            </ul>
          </div>

          {/* Developers */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Developers</h4>
            <ul className="space-y-2 text-slate-400 font-medium">
              <li><a href="#developers" className="hover:text-white transition-colors">Node.js & Python SDK</a></li>
              <li><a href="#developers" className="hover:text-white transition-colors">cURL REST API Docs</a></li>
              <li><a href="#architecture" className="hover:text-white transition-colors">AWS Architecture</a></li>
              <li><a href="#developers" className="hover:text-white transition-colors">Integrations Marketplace</a></li>
            </ul>
          </div>

          {/* Company & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Security & Compliance</h4>
            <ul className="space-y-2 text-slate-400 font-medium">
              <li><a href="#security" className="hover:text-white transition-colors">SOC 2 Type II Cert</a></li>
              <li><a href="#security" className="hover:text-white transition-colors">GDPR & ISO 27001</a></li>
              <li><a href="#security" className="hover:text-white transition-colors">2FA & Audit Streaming</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Enterprise SLA</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-500">
            © 2026 CLOUDVAULT X Inc. All rights reserved. Powered by AWS S3 & Node.js
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 text-slate-400">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white transition-colors flex items-center gap-1 text-xs"
          >
            <ArrowUp className="w-4 h-4" /> Top
          </button>
        </div>
      </div>
    </footer>
  );
};
