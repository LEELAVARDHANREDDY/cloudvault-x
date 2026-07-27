import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ToastContainer } from './ToastContainer';
import { CustomCursor } from './CustomCursor';
import { CommandPalette } from './CommandPalette';
import { NotificationCenter } from './NotificationCenter';
import { HelpCenterModal } from './HelpCenterModal';
import { FeedbackModal } from './FeedbackModal';
import { KeyboardShortcutsModal } from './KeyboardShortcutsModal';
import { useFileStore, CloudFile } from '../store/useFileStore';
import { useNotificationStore } from '../store/useNotificationStore';

export const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const { addFile } = useFileStore();
  const { addToast } = useNotificationStore();

  const handleOpenUploadModal = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.onchange = (e: any) => {
      const selectedFiles = e.target.files;
      if (selectedFiles && selectedFiles.length > 0) {
        Array.from(selectedFiles).forEach((file: any) => {
          const newCloudFile: CloudFile = {
            id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
            name: file.name,
            size: file.size,
            mimeType: file.type || 'application/octet-stream',
            category: 'document',
            url: URL.createObjectURL(file),
            s3Key: `users/demouser/${file.name}`,
            s3Bucket: 'cloudvault-x-enterprise-storage',
            awsRegion: 'us-east-1',
            encryption: 'AES-256',
            version: 'v1.0',
            ownerName: 'Alex Mercer',
            ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
            isStarred: false,
            isPinned: false,
            isTrash: false,
            downloadCount: 0,
            tags: ['upload', 'aws-s3'],
            createdAt: new Date().toISOString().split('T')[0],
            updatedAt: new Date().toISOString().split('T')[0]
          };
          addFile(newCloudFile);
        });

        addToast({
          type: 'success',
          title: 'Direct S3 Upload Complete',
          message: `${selectedFiles.length} file(s) ingested into your vault via Presigned S3 URL.`
        });
      }
    };
    input.click();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans relative selection:bg-brand-500 selection:text-white">
      <CustomCursor />

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpenHelp={() => setHelpOpen(true)}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onOpenUploadModal={handleOpenUploadModal}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Floating Modals & Drawers */}
      <CommandPalette isOpen={commandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} />
      <NotificationCenter isOpen={notificationsOpen} onClose={() => setNotificationsOpen(false)} />
      <HelpCenterModal isOpen={helpOpen} onClose={() => setHelpOpen(false)} />
      <FeedbackModal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
      <KeyboardShortcutsModal isOpen={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      <ToastContainer />
    </div>
  );
};
