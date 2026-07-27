import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Share2, Star, Trash2, Eye, ShieldCheck, FileText, HardDrive } from 'lucide-react';
import { useFileStore, CloudFile } from '../store/useFileStore';
import { useNotificationStore } from '../store/useNotificationStore';

interface FilePreviewModalProps {
  file: CloudFile | null;
  onClose: () => void;
}

export const FilePreviewModal: React.FC<FilePreviewModalProps> = ({ file, onClose }) => {
  const { toggleStar, setShareModalFile } = useFileStore();
  const { addToast } = useNotificationStore();

  if (!file) return null;

  const handleDownload = () => {
    addToast({
      type: 'success',
      title: 'Downloading file via Presigned AWS S3 URL',
      message: `${file.name} download initiated.`
    });
    if (file.url) {
      window.open(file.url, '_blank');
    }
  };

  const handleShare = () => {
    setShareModalFile(file);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-4xl max-h-[90vh] glass-panel rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Modal Header */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-xl bg-brand-500/20 border border-brand-500/30">
                <FileText className="w-5 h-5 text-brand-400" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-white truncate">{file.name}</h3>
                <p className="text-xs text-slate-400">
                  {(file.size / 1024 / 1024).toFixed(2)} MB • {file.mimeType} • Uploaded {file.createdAt}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleStar(file.id)}
                className={`p-2 rounded-xl glass-card transition-colors ${
                  file.isStarred ? 'text-amber-400' : 'text-slate-400 hover:text-white'
                }`}
                title="Star File"
              >
                <Star className={`w-4 h-4 ${file.isStarred ? 'fill-amber-400' : ''}`} />
              </button>
              <button
                onClick={handleShare}
                className="p-2 rounded-xl glass-card text-slate-300 hover:text-white"
                title="Create Share Link"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={handleDownload}
                className="px-3 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs shadow-neon flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download
              </button>
              <button onClick={onClose} className="p-2 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Viewer Area */}
          <div className="flex-1 bg-slate-950/80 p-6 flex items-center justify-center min-h-[350px] overflow-auto">
            {file.category === 'image' && file.url ? (
              <img
                src={file.url}
                alt={file.name}
                className="max-h-[60vh] max-w-full rounded-xl object-contain shadow-2xl border border-white/10"
              />
            ) : file.category === 'video' && file.url ? (
              <video controls src={file.url} className="max-h-[60vh] w-full rounded-xl shadow-2xl">
                Your browser does not support video playback.
              </video>
            ) : file.category === 'document' && file.url?.endsWith('.pdf') ? (
              <iframe src={file.url} title={file.name} className="w-full h-[60vh] rounded-xl border border-white/10" />
            ) : (
              <div className="text-center py-12 flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center">
                  <ShieldCheck className="w-8 h-8 text-brand-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">AWS S3 Encrypted Object</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-md">
                    Direct stream preview is ready. Download using presigned AWS security key to inspect content locally.
                  </p>
                </div>
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-white/10"
                >
                  Download {file.name}
                </button>
              </div>
            )}
          </div>

          {/* Footer Metadata */}
          <div className="px-6 py-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-300">AWS S3 Key:</span>
              <code className="text-[11px] bg-slate-900 px-2 py-0.5 rounded text-sky-400 font-mono">
                {file.s3Key}
              </code>
            </div>
            <span>Downloads: {file.downloadCount}</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
