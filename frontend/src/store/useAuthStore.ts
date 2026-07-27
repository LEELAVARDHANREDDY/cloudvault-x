import { create } from 'zustand';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'user';
  avatar?: string;
  storageLimit: number;
  usedStorage: number;
  fileCount: number;
  folderCount: number;
  twoFactorEnabled: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginSuccess: (user: User, token: string) => void;
  logout: () => void;
  updateUserStorage: (usedStorage: number, fileCount: number, folderCount: number) => void;
}

const demoUser: User = {
  id: 'usr_demo_101',
  name: 'Alex Mercer',
  email: 'alex.mercer@enterprise.io',
  role: 'super_admin',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  storageLimit: 53687091200, // 50 GB
  usedStorage: 18790481920, // ~17.5 GB
  fileCount: 142,
  folderCount: 18,
  twoFactorEnabled: true
};

export const useAuthStore = create<AuthState>((set) => ({
  user: demoUser,
  token: localStorage.getItem('cv_token') || 'demo_jwt_token_cloudvault_x',
  isAuthenticated: true,
  isLoading: false,
  loginSuccess: (user, token) => {
    localStorage.setItem('cv_token', token);
    set({ user, token, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('cv_token');
    set({ user: null, token: null, isAuthenticated: false });
  },
  updateUserStorage: (usedStorage, fileCount, folderCount) => {
    set((state) => (state.user ? {
      user: {
        ...state.user,
        usedStorage,
        fileCount,
        folderCount
      }
    } : {}));
  }
}));
