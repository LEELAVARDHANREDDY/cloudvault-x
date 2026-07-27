import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Bot, User } from 'lucide-react';

export const AiChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! I am CloudVault AI Assistant. Ask me anything about AWS S3 presigned URLs, RBAC permissions, or zero-knowledge security.'
    }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setInputMsg('');

    setTimeout(() => {
      let botResponse = 'CloudVault X utilizes AWS SDK v3 with direct presigned S3 URLs for high-speed client-to-bucket uploads without node bottlenecks.';
      if (userText.toLowerCase().includes('price') || userText.toLowerCase().includes('cost')) {
        botResponse = 'Our Developer plan starts at ₹1,499/mo (100GB), Pro Vault at ₹6,499/mo (2TB), and Business at ₹14,999/mo (10TB).';
      } else if (userText.toLowerCase().includes('security') || userText.toLowerCase().includes('encrypt')) {
        botResponse = 'All assets are encrypted using military AES-256 KMS keys before storage, with optional password protection on share links.';
      }
      setMessages((prev) => [...prev, { sender: 'bot', text: botResponse }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-80 sm:w-96 glass-panel rounded-3xl border border-white/10 shadow-2xl overflow-hidden mb-4 flex flex-col h-[420px]"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-slate-900/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-xl bg-brand-500/20 text-brand-400">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">CloudVault AI Copilot</h4>
                  <p className="text-[9px] text-emerald-400 font-mono">AWS Architecture Active</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/90 text-xs">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'bot' && (
                    <div className="w-6 h-6 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      m.sender === 'user'
                        ? 'bg-brand-500 text-white rounded-br-none'
                        : 'glass-card border border-white/10 text-slate-200 rounded-bl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-white/10 bg-slate-900/80 flex gap-2">
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Ask AI Assistant..."
                className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              <button type="submit" className="p-2 rounded-xl bg-brand-500 text-white shadow-neon">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-sky-400 text-white shadow-neon flex items-center justify-center hover:scale-110 transition-transform group"
      >
        <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  );
};
