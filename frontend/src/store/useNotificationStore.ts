import { create } from 'zustand';

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  type: 'security' | 'storage' | 'sharing' | 'system';
}

interface NotificationState {
  toasts: ToastItem[];
  notifications: AppNotification[];
  addToast: (toast: Omit<ToastItem, 'id'>) => void;
  removeToast: (id: string) => void;
  markAsRead: (id: string) => void;
  clearAllNotifications: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  toasts: [],
  notifications: [
    {
      id: 'notif-1',
      title: 'Welcome to CloudVault X',
      message: 'Your 50 GB high-performance AWS S3 cloud vault is active and ready.',
      timestamp: 'Just now',
      isRead: false,
      type: 'system'
    },
    {
      id: 'notif-2',
      title: 'Security Audit Completed',
      message: 'Two-Factor Authentication recommendation & SSL cert validated.',
      timestamp: '2 hours ago',
      isRead: false,
      type: 'security'
    },
    {
      id: 'notif-3',
      title: 'Storage Snapshot',
      message: 'You have used 18.4 GB of your 50 GB allocated capacity.',
      timestamp: '1 day ago',
      isRead: true,
      type: 'storage'
    }
  ],
  addToast: (toast) => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 4000);
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    })),
  clearAllNotifications: () => set({ notifications: [] })
}));
