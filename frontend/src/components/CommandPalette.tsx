import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, Folder, Star, Shield, ArrowRight, X } from 'lucide-react';
import { useFileStore } from '../store/useFileStore';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const { files, folders, setPreviewFile } = useFileStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open triggered from header or hotkey
        }
      }
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredFiles = files.filter(
    (f) =>
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredFolders = folders.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()));

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="w-full max-w-2xl glass-panel rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
        >
          {/* Search Bar Input */}
          <div className="flex items-center px-4 py-3.5 border-b border-white/10 gap-3">
            <Search className="w-5 h-5 text-brand-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search files, folders, tags, or press ESC to exit..."
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none"
              autoFocus
            />
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Results List */}
          <div className="max-h-96 overflow-y-auto p-4 space-y-4">
            {filteredFolders.length > 0 && (
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                  Folders
                </span>
                <div className="space-y-1">
                  {filteredFolders.map((folder) => (
                    <button
                      key={folder.id}
                      onClick={onClose}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl glass-card hover:border-brand-500/50 text-left transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <Folder className="w-4 h-4 text-brand-400" />
                        <span className="text-xs font-semibold text-slate-200">{folder.name}</span>
                      </div>
                      <span className="text-[10px] text-slate-500">{folder.itemCount} items</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredFiles.length > 0 ? (
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                  Files ({filteredFiles.length})
                </span>
                <div className="space-y-1">
                  {filteredFiles.map((file) => (
                    <button
                      key={file.id}
                      onClick={() => {
                        setPreviewFile(file);
                        onClose();
                      }}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl glass-card hover:border-brand-500/50 text-left transition-all group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-4 h-4 text-sky-400 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-slate-200 truncate group-hover:text-brand-300">
                            {file.name}
                          </p>
                          <p className="text-[10px] text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {file.isStarred && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />}
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-brand-400 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : query ? (
              <div className="text-center py-8 text-slate-500 text-xs">
                No matching files or folders found for "{query}".
              </div>
            ) : null}
          </div>

          <div className="px-4 py-2 bg-slate-900/50 border-t border-white/10 flex justify-between text-[11px] text-slate-500">
            <span>Tip: Use ↑ ↓ to navigate</span>
            <span>ESC to close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
