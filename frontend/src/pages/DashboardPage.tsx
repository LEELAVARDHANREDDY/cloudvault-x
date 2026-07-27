import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HardDrive,
  FolderPlus,
  UploadCloud,
  Share2,
  Users,
  RotateCcw,
  Grid,
  List,
  Table as TableIcon,
  Star,
  Trash2,
  Eye,
  Folder,
  FileText,
  Search,
  Filter,
  ArrowUpDown,
  Lock,
  Globe2,
  Server,
  Activity,
  CheckCircle2,
  Zap,
  MoreVertical,
  SlidersHorizontal,
  ChevronRight,
  Shield,
  Download,
  Info
} from 'lucide-react';
import { useFileStore, CloudFile, CloudFolder } from '../store/useFileStore';
import { useNotificationStore } from '../store/useNotificationStore';
import { useAuthStore } from '../store/useAuthStore';
import { FilePreviewModal } from '../components/FilePreviewModal';
import { ShareModal } from '../components/ShareModal';
import { RightInspectorPanel } from '../components/RightInspectorPanel';

export const DashboardPage: React.FC = () => {
  const {
    files,
    folders,
    currentFolderId,
    setCurrentFolder,
    viewMode,
    setViewMode,
    activeTab,
    selectedCategory,
    setCategory,
    toggleStar,
    moveToTrash,
    restoreFromTrash,
    deletePermanently,
    addFolder,
    addFile,
    previewFile,
    setPreviewFile,
    inspectorFile,
    setInspectorFile,
    shareModalFile,
    setShareModalFile,
    selectedFileIds,
    toggleFileSelection,
    selectAllFiles,
    clearSelection
  } = useFileStore();

  const { user } = useAuthStore();
  const { addToast } = useNotificationStore();

  const [newFolderName, setNewFolderName] = useState('');
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  // Enterprise Top KPI Stats
  const kpiStats = [
    { label: 'Total Allocated Storage', value: '2.0 TB', sub: 'AWS S3 Bucket Capacity', color: 'text-brand-400' },
    { label: 'Storage Used', value: '18.4 GB', sub: '35% of total capacity', color: 'text-sky-400' },
    { label: 'Available Storage', value: '1.98 TB', sub: 'Instant Availability', color: 'text-emerald-400' },
    { label: 'Cloud Objects', value: '142 Files', sub: 'Ingested via presigned URLs', color: 'text-purple-400' },
    { label: 'Active Workspace Folders', value: '18 Folders', sub: 'Hierarchical Structure', color: 'text-amber-400' },
    { label: 'Active Team Members', value: '24 Users', sub: 'RBAC Policy Enforced', color: 'text-indigo-400' },
    { label: 'API Requests Today', value: '14.2K', sub: 'Node Express Cluster', color: 'text-rose-400' },
    { label: 'Monthly Stream Bandwidth', value: '102.5 GB', sub: 'CloudFront CDN Accelerated', color: 'text-teal-400' }
  ];

  // Quick Actions
  const quickActions = [
    {
      title: 'Upload Files',
      desc: 'Direct S3 Presigned stream',
      icon: UploadCloud,
      color: 'from-brand-600 to-sky-400',
      action: () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.multiple = true;
        input.click();
      }
    },
    {
      title: 'Create Folder',
      desc: 'Organize assets & files',
      icon: FolderPlus,
      color: 'from-purple-600 to-indigo-500',
      action: () => setIsCreatingFolder(true)
    },
    {
      title: 'Share Folder',
      desc: 'Bcrypt password protection',
      icon: Share2,
      color: 'from-amber-500 to-orange-500',
      action: () => {
        if (folders.length > 0) setShareModalFile(folders[0]);
      }
    },
    {
      title: 'Invite Team',
      desc: 'RBAC access & roles',
      icon: Users,
      color: 'from-emerald-500 to-teal-600',
      action: () => addToast({ type: 'info', title: 'Team Invite', message: 'Invite team dialog opened.' })
    },
    {
      title: 'Restore Backup',
      desc: 'AWS S3 snapshot restore',
      icon: RotateCcw,
      color: 'from-rose-500 to-pink-600',
      action: () => addToast({ type: 'success', title: 'Backup Restored', message: 'AWS S3 object version verified.' })
    }
  ];

  // Derived view from pathname or activeTab
  const path = window.location.pathname.replace('/', '');
  const activeView = path === 'files' ? 'my-files' : path || activeTab;

  // Filter Files
  const filteredFiles = files.filter((f) => {
    if (activeView === 'trash') return f.isTrash;
    if (f.isTrash) return false;
    if (activeView === 'starred' && !f.isStarred) return false;
    if (selectedCategory && f.category !== selectedCategory) return false;
    if (currentFolderId !== null) return f.folderId === currentFolderId;
    return true;
  });

  const filteredFolders = folders.filter((f) => {
    if (activeView === 'trash') return f.isTrash;
    if (f.isTrash) return false;
    return f.parentFolderId === currentFolderId;
  });

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    addFolder(newFolderName.trim());
    addToast({ type: 'success', title: 'Folder Created', message: `Folder "${newFolderName}" ready.` });
    setNewFolderName('');
    setIsCreatingFolder(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      Array.from(e.dataTransfer.files).forEach((file) => {
        const ext = file.name.split('.').pop()?.toLowerCase() || '';
        const cat = ['png', 'jpg', 'jpeg'].includes(ext) ? 'image' : ['mp4', 'mov'].includes(ext) ? 'video' : 'document';
        const newFile: CloudFile = {
          id: `file_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          name: file.name,
          size: file.size,
          mimeType: file.type || 'application/octet-stream',
          category: cat as any,
          url: URL.createObjectURL(file),
          s3Key: `users/demouser/${file.name}`,
          s3Bucket: 'cloudvault-x-enterprise-storage',
          awsRegion: 'us-east-1',
          encryption: 'AES-256',
          version: 'v1.0',
          ownerName: user?.name || 'Alex Mercer',
          ownerAvatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
          isStarred: false,
          isPinned: false,
          isTrash: false,
          downloadCount: 0,
          tags: ['upload', 'aws-s3'],
          createdAt: new Date().toISOString().split('T')[0],
          updatedAt: new Date().toISOString().split('T')[0],
          folderId: currentFolderId
        };
        addFile(newFile);
      });
      addToast({ type: 'success', title: 'Direct S3 Upload Complete', message: `${e.dataTransfer.files.length} file(s) ingested.` });
    }
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className="p-6 space-y-6 max-w-[1600px] mx-auto min-h-screen relative font-sans text-slate-100"
    >
      {/* Drag & Drop Overlay */}
      {isDragOver && (
        <div className="fixed inset-0 z-50 bg-brand-500/20 backdrop-blur-md border-4 border-dashed border-brand-400 rounded-3xl flex items-center justify-center pointer-events-none">
          <div className="text-center bg-[#050816]/95 p-8 rounded-3xl border border-white/10 shadow-2xl space-y-3">
            <UploadCloud className="w-16 h-16 text-brand-400 mx-auto animate-bounce" />
            <h3 className="text-xl font-bold text-white">Drop files to ingest into AWS S3 Vault</h3>
            <p className="text-xs text-slate-400">Military AES-256 KMS Key encryption applied on stream</p>
          </div>
        </div>
      )}

      {/* Top Header Title & System Health */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <HardDrive className="w-6 h-6 text-brand-400" /> Enterprise Storage Console
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            AWS S3 Bucket Telemetry • {filteredFiles.length} Object(s) • {filteredFolders.length} Folder(s) in active view
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 rounded-xl glass-panel border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <Server className="w-4 h-4" /> Cloud Health: 100% Operational (14ms)
          </span>
        </div>
      </div>

      {/* 8 Enterprise KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        {kpiStats.map((kpi, idx) => (
          <div key={idx} className="glass-card p-3.5 rounded-2xl border border-white/10 flex flex-col justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 truncate block">{kpi.label}</span>
            <div className={`text-lg font-extrabold mt-1 truncate ${kpi.color}`}>{kpi.value}</div>
            <span className="text-[9px] text-slate-500 mt-1 truncate">{kpi.sub}</span>
          </div>
        ))}
      </div>

      {/* Quick Action Cards */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {quickActions.map((act, idx) => {
            const Icon = act.icon;
            return (
              <div
                key={idx}
                onClick={act.action}
                className="glass-card p-4 rounded-2xl border border-white/10 glass-card-hover cursor-pointer flex items-center gap-3 group"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${act.color} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-white group-hover:text-brand-300 truncate">{act.title}</h4>
                  <p className="text-[10px] text-slate-400 truncate">{act.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Explorer Toolbar */}
      <div className="glass-panel p-4 rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#050816]/80">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setCategory(null)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === null ? 'bg-brand-500 text-white shadow-neon' : 'glass-card text-slate-400 hover:text-white'
            }`}
          >
            All Types
          </button>
          {['document', 'image', 'video', 'archive'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all ${
                selectedCategory === cat ? 'bg-brand-500 text-white shadow-neon' : 'glass-card text-slate-400 hover:text-white'
              }`}
            >
              {cat}s
            </button>
          ))}
        </div>

        {/* View Mode Toggle (Grid / List / Table) */}
        <div className="flex items-center gap-3">
          <div className="flex items-center p-1 rounded-xl glass-card border border-white/10">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-slate-400 transition-colors ${
                viewMode === 'grid' ? 'bg-brand-500 text-white shadow-sm' : 'hover:text-white'
              }`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg text-slate-400 transition-colors ${
                viewMode === 'list' ? 'bg-brand-500 text-white shadow-sm' : 'hover:text-white'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-slate-400 transition-colors ${
                viewMode === 'table' ? 'bg-brand-500 text-white shadow-sm' : 'hover:text-white'
              }`}
              title="Table View"
            >
              <TableIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Create Folder Modal Inline Form */}
      {isCreatingFolder && (
        <form onSubmit={handleCreateFolder} className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center gap-3 max-w-md">
          <Folder className="w-5 h-5 text-brand-400 shrink-0" />
          <input
            type="text"
            required
            autoFocus
            placeholder="Folder Name (e.g. Design Assets 2026)"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none"
          />
          <button type="submit" className="px-3 py-1.5 rounded-xl bg-brand-500 text-white text-xs font-semibold">
            Create
          </button>
          <button type="button" onClick={() => setIsCreatingFolder(false)} className="text-xs text-slate-400 hover:text-white">
            Cancel
          </button>
        </form>
      )}

      {/* Pinned Folders */}
      {filteredFolders.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Folders</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredFolders.map((folder) => (
              <div
                key={folder.id}
                onClick={() => setCurrentFolder(folder.id, folder.name)}
                className="glass-card p-4 rounded-2xl glass-card-hover border border-white/10 cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center shrink-0">
                    <Folder className="w-5 h-5 text-brand-400" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-200 truncate group-hover:text-brand-300">
                      {folder.name}
                    </h4>
                    <p className="text-[10px] text-slate-500">{folder.itemCount} files</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Files Display (Grid, List, Table) */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Files ({filteredFiles.length})
          </h3>
          {selectedFileIds.length > 0 && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-brand-500/20 border border-brand-500/30 text-xs text-brand-300">
              <span>{selectedFileIds.length} selected</span>
              <button onClick={clearSelection} className="hover:underline text-[10px]">Clear</button>
            </div>
          )}
        </div>

        {filteredFiles.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  onClick={() => setInspectorFile(file)}
                  className="glass-card p-4 rounded-2xl glass-card-hover border border-white/10 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2 rounded-xl bg-slate-900/80 border border-white/10">
                        <FileText className="w-5 h-5 text-brand-400" />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[9px] font-bold">
                          {file.encryption}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleStar(file.id);
                          }}
                          className={`p-1.5 rounded-lg transition-colors ${
                            file.isStarred ? 'text-amber-400' : 'text-slate-600 hover:text-slate-300'
                          }`}
                        >
                          <Star className={`w-4 h-4 ${file.isStarred ? 'fill-amber-400' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <h4 className="text-xs font-bold text-slate-100 truncate group-hover:text-brand-300 mb-1">
                      {file.name}
                    </h4>
                    <p className="text-[10px] text-slate-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB • {file.version} • {file.createdAt}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-slate-400">
                    <div className="flex items-center gap-2">
                      <img src={file.ownerAvatar} alt={file.ownerName} className="w-5 h-5 rounded-full object-cover" />
                      <span className="text-[10px] text-slate-400 truncate max-w-[80px]">{file.ownerName}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewFile(file);
                        }}
                        className="p-1 text-slate-400 hover:text-white"
                        title="Preview"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShareModalFile(file);
                        }}
                        className="p-1 text-slate-400 hover:text-white"
                        title="Share Link"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          moveToTrash(file.id);
                        }}
                        className="p-1 text-slate-400 hover:text-rose-400"
                        title="Trash"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : viewMode === 'table' ? (
            /* Enterprise Table View */
            <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden bg-[#050816]/90">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 font-semibold uppercase text-[10px]">
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Version</th>
                    <th className="py-3 px-4">Encryption</th>
                    <th className="py-3 px-4">AWS Region</th>
                    <th className="py-3 px-4">Size</th>
                    <th className="py-3 px-4">Owner</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-200">
                  {filteredFiles.map((file) => (
                    <tr
                      key={file.id}
                      onClick={() => setInspectorFile(file)}
                      className="hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <td className="py-3 px-4 font-bold text-white flex items-center gap-2">
                        <FileText className="w-4 h-4 text-brand-400 shrink-0" />
                        <span className="truncate max-w-xs">{file.name}</span>
                      </td>
                      <td className="py-3 px-4 font-mono text-[10px] font-bold text-brand-300">{file.version}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[9px] font-bold">
                          {file.encryption}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-sky-400 text-[10px]">{file.awsRegion}</td>
                      <td className="py-3 px-4 font-mono text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</td>
                      <td className="py-3 px-4 flex items-center gap-2">
                        <img src={file.ownerAvatar} alt={file.ownerName} className="w-5 h-5 rounded-full object-cover" />
                        <span>{file.ownerName}</span>
                      </td>
                      <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => setPreviewFile(file)} className="p-1 text-slate-400 hover:text-white">
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => setShareModalFile(file)} className="p-1 text-slate-400 hover:text-white">
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => moveToTrash(file.id)} className="p-1 text-slate-400 hover:text-rose-400">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* List View */
            <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden divide-y divide-white/5 bg-[#050816]/90">
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  onClick={() => setInspectorFile(file)}
                  className="p-3.5 flex items-center justify-between hover:bg-white/5 transition-all text-xs cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <FileText className="w-4 h-4 text-brand-400 shrink-0" />
                    <span className="font-bold text-slate-200 truncate">{file.name}</span>
                  </div>
                  <div className="w-24 text-slate-400 font-mono">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                  <div className="w-24 font-mono text-emerald-400 text-[10px]">{file.encryption}</div>
                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    <button onClick={() => setPreviewFile(file)} className="p-1.5 text-slate-400 hover:text-white">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => setShareModalFile(file)} className="p-1.5 text-slate-400 hover:text-white">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => moveToTrash(file.id)} className="p-1.5 text-slate-400 hover:text-rose-400">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          /* Empty State */
          <div className="glass-card p-12 rounded-3xl border border-white/10 text-center text-slate-400 space-y-3">
            <HardDrive className="w-12 h-12 text-slate-600 mx-auto" />
            <h4 className="text-base font-bold text-white">No files matching current view criteria</h4>
            <p className="text-xs max-w-sm mx-auto">
              Drag and drop assets directly onto the workspace to upload via AWS S3 Presigned Channel.
            </p>
          </div>
        )}
      </div>

      {/* Modals & Inspectors */}
      <FilePreviewModal file={previewFile} onClose={() => setPreviewFile(null)} />
      <ShareModal item={shareModalFile} onClose={() => setShareModalFile(null)} />
      <RightInspectorPanel file={inspectorFile} onClose={() => setInspectorFile(null)} />
    </div>
  );
};
