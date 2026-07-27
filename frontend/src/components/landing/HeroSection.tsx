import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Cloud,
  ArrowRight,
  Play,
  ShieldCheck,
  FileText,
  Video,
  Image as ImageIcon,
  Code,
  CheckCircle2,
  Server,
  Zap,
  BookOpen,
  Cpu,
  Sparkles,
  Activity,
  Globe2,
  Calendar,
  Layers
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    setMousePos({
      x: (clientX - window.innerWidth / 2) / 35,
      y: (clientY - window.innerHeight / 2) / 35
    });
  };

  const statusMetrics = [
    { label: 'AI Systems', value: 'Operational', color: 'text-emerald-400 font-bold' },
    { label: 'SLA Durability Uptime', value: '99.999999999%', color: 'text-cyan-400 font-mono font-bold' },
    { label: 'AWS Global Regions', value: '32+ Active', color: 'text-purple-400 font-bold' },
    { label: 'Global Enterprise Users', value: '250K+', color: 'text-amber-400 font-bold' },
    { label: 'Cloud Objects Stored', value: '10M+', color: 'text-blue-400 font-bold' }
  ];

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto overflow-hidden min-h-[90vh] flex flex-col justify-center"
    >
      {/* Aurora Ambient Glows */}
      <div className="absolute top-10 left-1/4 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-purple-600/20 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Content Column (7 cols) */}
        <div className="lg:col-span-7 text-left space-y-6">
          {/* Tag Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-blue-500/30 text-blue-300 text-xs font-semibold shadow-lg"
          >
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>Secure. Scalable. Built for Enterprises.</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
          >
            Enterprise Cloud Storage <br />
            <span>Powered by </span>
            <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 text-transparent bg-clip-text">
              AWS Infrastructure
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed font-normal"
          >
            Military-grade security, blazing fast performance, and enterprise analytics to store, manage and protect your data at any scale.
          </motion.p>

          {/* Buttons Collection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-2 flex flex-wrap items-center gap-3.5"
          >
            {/* Primary Button */}
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-btn hover:bg-gradient-btn-hover text-white font-bold text-xs shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:scale-105 transition-all flex items-center gap-2 group"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Launch Enterprise Workspace</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Secondary Button */}
            <button
              onClick={() => navigate('/signup')}
              className="px-5 py-3.5 rounded-2xl glass-panel border border-white/15 text-slate-200 hover:text-white font-semibold text-xs hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-blue-400" />
              <span>Book Live Demo</span>
            </button>

            {/* Outline Button */}
            <a
              href="#architecture"
              className="px-5 py-3.5 rounded-2xl border border-blue-500/40 text-blue-300 font-semibold text-xs hover:bg-blue-500/10 transition-all flex items-center gap-2"
            >
              <Layers className="w-4 h-4 text-blue-400" />
              <span>View Architecture</span>
            </a>

            {/* Glass Button */}
            <a
              href="#architecture"
              className="px-5 py-3.5 rounded-2xl glass-panel hover:bg-white/10 text-slate-300 font-semibold text-xs border border-white/10 transition-all flex items-center gap-2"
            >
              <Play className="w-3.5 h-3.5 text-cyan-400" />
              <span>Watch Product Tour</span>
            </a>

            {/* Text Button */}
            <a
              href="#faq"
              className="px-4 py-3.5 text-slate-400 hover:text-white font-semibold text-xs transition-colors flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read Documentation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Right 3D Cloud Server Column (5 cols) */}
        <div className="lg:col-span-5 relative">
          {/* Floating AWS Telemetry Status Card */}
          <motion.div
            animate={{ x: -mousePos.x * 1.2, y: -mousePos.y * 1.2 }}
            className="glass-card p-5 rounded-[24px] border border-white/10 shadow-2xl relative z-20 w-full max-w-md mx-auto mb-6 text-left bg-[#0B1023]/90"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Server className="w-4 h-4 text-blue-400" /> AWS Telemetry Status
              </span>
            </div>
            <div className="space-y-2.5 mt-3 text-xs">
              {statusMetrics.map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="text-slate-400 font-medium">{item.label}</span>
                  <span className={item.color}>{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 3D Illustration Graphics Frame */}
          <motion.div
            animate={{ x: mousePos.x, y: mousePos.y }}
            className="glass-card p-3 rounded-[24px] border border-white/10 shadow-2xl relative overflow-hidden group"
          >
            <img
              src="/cloud_server_3d.png"
              alt="CloudVault X 3D Cloud Server"
              className="w-full h-auto rounded-[20px] object-cover hover:scale-105 transition-transform duration-700"
            />

            {/* Floating Asset Icons Badges */}
            <div className="absolute top-4 left-4 glass-panel px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 text-xs font-bold text-white shadow-xl">
              <div className="p-1 rounded-lg bg-rose-500/20 text-rose-400">
                <FileText className="w-4 h-4" />
              </div>
              <span>PDF</span>
            </div>

            <div className="absolute top-16 right-4 glass-panel px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 text-xs font-bold text-white shadow-xl">
              <div className="p-1 rounded-lg bg-purple-500/20 text-purple-400">
                <Code className="w-4 h-4" />
              </div>
              <span>&lt;/&gt;</span>
            </div>

            <div className="absolute bottom-16 left-4 glass-panel px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 text-xs font-bold text-white shadow-xl">
              <div className="p-1 rounded-lg bg-blue-500/20 text-blue-400">
                <ImageIcon className="w-4 h-4" />
              </div>
              <span>RAW</span>
            </div>

            <div className="absolute bottom-4 right-4 glass-panel px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 text-xs font-bold text-white shadow-xl">
              <div className="p-1 rounded-lg bg-emerald-500/20 text-emerald-400">
                <BookOpen className="w-4 h-4" />
              </div>
              <span>DOCX</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
