import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cloud,
  Search,
  Sun,
  Moon,
  Bell,
  Globe,
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
  Code,
  BookOpen,
  Building2,
  HelpCircle,
  FileText
} from 'lucide-react';
import { useThemeStore } from '../store/useThemeStore';
import { useAuthStore } from '../store/useAuthStore';
import { useNotificationStore } from '../store/useNotificationStore';

interface FloatingNavbarProps {
  onOpenCommandPalette?: () => void;
  onOpenNotifications?: () => void;
}

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  onOpenCommandPalette,
  onOpenNotifications
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('EN');
  const [showLangMenu, setShowLangMenu] = useState(false);

  const { isDarkMode, toggleTheme } = useThemeStore();
  const { isAuthenticated } = useAuthStore();
  const { notifications } = useNotificationStore();
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages = [
    { code: 'EN', name: 'English (US)' },
    { code: 'ES', name: 'Español' },
    { code: 'DE', name: 'Deutsch' },
    { code: 'JA', name: '日本語' },
    { code: 'FR', name: 'Français' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 py-3 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-panel py-2.5 px-5 shadow-glass border border-white/10'
            : 'bg-[#050816]/60 backdrop-blur-md py-3 px-5 border border-white/5'
        } flex items-center justify-between gap-3`}
      >
        {/* Left: Brand Logo & Subtitle */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <motion.div
            whileHover={{ scale: 1.08, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 400 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-sky-400 p-0.5 shadow-neon"
          >
            <div className="w-full h-full bg-[#050816] rounded-[10px] flex items-center justify-center">
              <Cloud className="w-5 h-5 text-brand-400 animate-pulse" />
            </div>
          </motion.div>
          <div className="hidden sm:block">
            <span className="text-lg font-bold tracking-tight text-white font-sans flex items-center gap-1">
              CloudVault <span className="text-brand-400 font-extrabold">X</span>
            </span>
            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold block -mt-1">
              Enterprise AWS S3
            </span>
          </div>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden xl:flex items-center gap-5 text-xs font-semibold text-slate-300">
          <a href="#features" className="hover:text-brand-400 transition-colors">Features</a>
          <a href="#solutions" className="hover:text-brand-400 transition-colors">Solutions</a>
          <a href="#architecture" className="hover:text-brand-400 transition-colors">AWS Architecture</a>
          <a href="#security" className="hover:text-brand-400 transition-colors flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Security
          </a>
          <a href="#developers" className="hover:text-brand-400 transition-colors flex items-center gap-1">
            <Code className="w-3.5 h-3.5 text-sky-400" /> Developers
          </a>
          <a href="#pricing" className="hover:text-brand-400 transition-colors">Pricing</a>
          <a href="#resources" className="hover:text-brand-400 transition-colors">Resources</a>
          <a href="#enterprise" className="hover:text-brand-400 transition-colors flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-purple-400" /> Enterprise
          </a>
          <a href="#docs" className="hover:text-brand-400 transition-colors flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-amber-400" /> Documentation
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Search Trigger */}
          <button
            onClick={onOpenCommandPalette}
            className="p-2 rounded-xl glass-card hover:border-brand-500/40 text-slate-300 hover:text-white transition-colors"
            title="Search (Ctrl+K)"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Notifications */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-xl glass-card text-slate-300 hover:text-white transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-400 animate-ping" />}
          </button>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="p-2 rounded-xl glass-card text-slate-300 hover:text-white text-xs font-mono font-semibold flex items-center gap-1 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-brand-400" />
              <span>{language}</span>
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-36 glass-panel rounded-xl border border-white/10 shadow-2xl py-1 z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setShowLangMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs transition-colors flex items-center justify-between ${
                      language === lang.code ? 'text-brand-400 font-bold bg-white/5' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <span>{lang.name}</span>
                    <span className="text-[10px] font-mono text-slate-500">{lang.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl glass-card hover:bg-white/10 text-slate-300 transition-colors"
            title="Toggle Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Auth & Primary CTA */}
          <div className="hidden sm:flex items-center gap-2">
            {!isAuthenticated && (
              <Link
                to="/login"
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-colors"
              >
                Sign In
              </Link>
            )}

            <button
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-sky-400 text-white font-bold text-xs shadow-neon hover:scale-105 transition-all flex items-center gap-1.5 group"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl glass-panel text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="xl:hidden mt-2 max-w-7xl mx-auto glass-panel p-6 rounded-2xl flex flex-col gap-3 border border-white/10 text-xs font-semibold"
          >
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 py-1.5">Features</a>
            <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 py-1.5">Solutions</a>
            <a href="#architecture" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 py-1.5">AWS Architecture</a>
            <a href="#security" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 py-1.5">Security</a>
            <a href="#developers" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 py-1.5">Developers</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 py-1.5">Pricing</a>
            <a href="#resources" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 py-1.5">Resources</a>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl glass-card text-slate-200 font-bold"
              >
                Sign In
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/dashboard');
                }}
                className="w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-sky-400 text-white font-bold shadow-neon"
              >
                Launch Dashboard
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
