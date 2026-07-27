import { create } from 'zustand';

export interface CloudFile {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  category: 'document' | 'image' | 'video' | 'audio' | 'archive' | 'other';
  url: string;
  s3Key: string;
  s3Bucket: string;
  awsRegion: string;
  encryption: 'AES-256' | 'AWS-KMS' | 'Customer-Key';
  version: string;
  ownerName: string;
  ownerAvatar: string;
  isStarred: boolean;
  isPinned: boolean;
  isTrash: boolean;
  downloadCount: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  folderId?: string | null;
  checksum?: string;
}

export interface CloudFolder {
  id: string;
  name: string;
  color: string;
  isPinned: boolean;
  isTrash: boolean;
  parentFolderId?: string | null;
  itemCount: number;
  createdAt: string;
}

interface FileState {
  files: CloudFile[];
  folders: CloudFolder[];
  currentFolderId: string | null;
  currentFolderPath: { id: string | null; name: string }[];
  viewMode: 'grid' | 'list' | 'table';
  searchQuery: string;
  selectedCategory: string | null;
  activeTab:
    | 'dashboard'
    | 'my-files'
    | 'recent'
    | 'shared'
    | 'starred'
    | 'folders'
    | 'collections'
    | 'media'
    | 'trash'
    | 'analytics'
    | 'activity'
    | 'notifications'
    | 'api-keys'
    | 'integrations'
    | 'admin'
    | 'security'
    | 'billing'
    | 'settings'
    | 'help';
  uploadingFiles: { name: string; progress: number; size: number }[];
  previewFile: CloudFile | null;
  inspectorFile: CloudFile | null;
  shareModalFile: CloudFile | CloudFolder | null;
  selectedFileIds: string[];

  setViewMode: (mode: 'grid' | 'list' | 'table') => void;
  setSearchQuery: (query: string) => void;
  setCategory: (category: string | null) => void;
  setActiveTab: (tab: any) => void;
  setCurrentFolder: (folderId: string | null, folderName?: string) => void;
  toggleStar: (fileId: string) => void;
  moveToTrash: (fileId: string) => void;
  restoreFromTrash: (fileId: string) => void;
  deletePermanently: (fileId: string) => void;
  addFile: (file: CloudFile) => void;
  addFolder: (name: string, color?: string) => void;
  setPreviewFile: (file: CloudFile | null) => void;
  setInspectorFile: (file: CloudFile | null) => void;
  setShareModalFile: (item: CloudFile | CloudFolder | null) => void;
  toggleFileSelection: (fileId: string) => void;
  selectAllFiles: () => void;
  clearSelection: () => void;
}

const mockFolders: CloudFolder[] = [
  { id: 'f-1', name: 'Design Systems & 3D Assets', color: '#3b82f6', isPinned: true, isTrash: false, itemCount: 24, createdAt: '2026-07-10' },
  { id: 'f-2', name: 'Quarterly Reports 2026', color: '#10b981', isPinned: true, isTrash: false, itemCount: 12, createdAt: '2026-07-15' },
  { id: 'f-3', name: 'AWS Cloud Architecture', color: '#8b5cf6', isPinned: false, isTrash: false, itemCount: 8, createdAt: '2026-07-18' },
  { id: 'f-4', name: 'Marketing Video Footage', color: '#ec4899', isPinned: false, isTrash: false, itemCount: 6, createdAt: '2026-07-20' },
  { id: 'f-5', name: 'Legal & Compliance Audit', color: '#f59e0b', isPinned: false, isTrash: false, itemCount: 15, createdAt: '2026-07-22' }
];

const mockFiles: CloudFile[] = [
  {
    id: 'file-1',
    name: 'CloudVault_Architecture_Overview.pdf',
    size: 14500000,
    mimeType: 'application/pdf',
    category: 'document',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    s3Key: 'users/demouser/CloudVault_Architecture_Overview.pdf',
    s3Bucket: 'cloudvault-x-enterprise-storage',
    awsRegion: 'us-east-1',
    encryption: 'AES-256',
    version: 'v2.4',
    ownerName: 'Alex Mercer',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    isStarred: true,
    isPinned: true,
    isTrash: false,
    downloadCount: 148,
    tags: ['aws', 'architecture', 'v2.4'],
    createdAt: '2026-07-25',
    updatedAt: '2026-07-27',
    folderId: 'f-3',
    checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
  },
  {
    id: 'file-2',
    name: 'Hero_Cloud_Graphic_3D.png',
    size: 8200000,
    mimeType: 'image/png',
    category: 'image',
    url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
    s3Key: 'users/demouser/Hero_Cloud_Graphic_3D.png',
    s3Bucket: 'cloudvault-x-enterprise-storage',
    awsRegion: 'eu-central-1',
    encryption: 'AWS-KMS',
    version: 'v1.0',
    ownerName: 'Sarah Connor',
    ownerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80',
    isStarred: true,
    isPinned: false,
    isTrash: false,
    downloadCount: 324,
    tags: ['ui', 'design', '3d'],
    createdAt: '2026-07-24',
    updatedAt: '2026-07-26',
    folderId: 'f-1',
    checksum: 'a4b1c2d3e4f506172839405162738495a1b2c3d4e5f6071829384756'
  },
  {
    id: 'file-3',
    name: 'Enterprise_SaaS_Demo_4K.mp4',
    size: 245000000,
    mimeType: 'video/mp4',
    category: 'video',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    s3Key: 'users/demouser/Enterprise_SaaS_Demo_4K.mp4',
    s3Bucket: 'cloudvault-x-enterprise-storage',
    awsRegion: 'ap-south-1',
    encryption: 'AES-256',
    version: 'v3.1',
    ownerName: 'Alex Mercer',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    isStarred: false,
    isPinned: false,
    isTrash: false,
    downloadCount: 512,
    tags: ['demo', 'video', 'promo'],
    createdAt: '2026-07-23',
    updatedAt: '2026-07-25',
    folderId: 'f-4',
    checksum: 'f8e7d6c5b4a392817061524334251607'
  },
  {
    id: 'file-4',
    name: 'AWS_S3_Bucket_Policies.json',
    size: 45000,
    mimeType: 'application/json',
    category: 'document',
    url: '',
    s3Key: 'users/demouser/AWS_S3_Bucket_Policies.json',
    s3Bucket: 'cloudvault-x-enterprise-storage',
    awsRegion: 'us-east-1',
    encryption: 'AWS-KMS',
    version: 'v1.2',
    ownerName: 'Devon Miles',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    isStarred: false,
    isPinned: false,
    isTrash: false,
    downloadCount: 89,
    tags: ['iam', 'aws', 'security'],
    createdAt: '2026-07-22',
    updatedAt: '2026-07-24'
  },
  {
    id: 'file-5',
    name: 'Q3_Financial_Forecast_Master.xlsx',
    size: 3400000,
    mimeType: 'application/vnd.ms-excel',
    category: 'document',
    url: '',
    s3Key: 'users/demouser/Q3_Financial_Forecast_Master.xlsx',
    s3Bucket: 'cloudvault-x-enterprise-storage',
    awsRegion: 'us-east-1',
    encryption: 'AES-256',
    version: 'v4.0',
    ownerName: 'Alex Mercer',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    isStarred: true,
    isPinned: false,
    isTrash: false,
    downloadCount: 285,
    tags: ['finance', '2026'],
    createdAt: '2026-07-21',
    updatedAt: '2026-07-26',
    folderId: 'f-2'
  },
  {
    id: 'file-6',
    name: 'SOC2_Compliance_Certificate.pdf',
    size: 5200000,
    mimeType: 'application/pdf',
    category: 'document',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    s3Key: 'users/demouser/SOC2_Compliance_Certificate.pdf',
    s3Bucket: 'cloudvault-x-enterprise-storage',
    awsRegion: 'eu-central-1',
    encryption: 'Customer-Key',
    version: 'v1.0',
    ownerName: 'Sarah Connor',
    ownerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80',
    isStarred: true,
    isPinned: true,
    isTrash: false,
    downloadCount: 190,
    tags: ['soc2', 'audit', 'compliance'],
    createdAt: '2026-07-20',
    updatedAt: '2026-07-22',
    folderId: 'f-5'
  }
];

export const useFileStore = create<FileState>((set) => ({
  files: mockFiles,
  folders: mockFolders,
  currentFolderId: null,
  currentFolderPath: [{ id: null, name: 'Root Storage' }],
  viewMode: 'grid',
  searchQuery: '',
  selectedCategory: null,
  activeTab: 'dashboard',
  uploadingFiles: [],
  previewFile: null,
  inspectorFile: null,
  shareModalFile: null,
  selectedFileIds: [],

  setViewMode: (mode) => set({ viewMode: mode }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setCategory: (category) => set({ selectedCategory: category }),
  setActiveTab: (tab) => set({ activeTab: tab }),

  setCurrentFolder: (folderId, folderName) =>
    set((state) => {
      if (folderId === null) {
        return { currentFolderId: null, currentFolderPath: [{ id: null, name: 'Root Storage' }] };
      }
      const existingIdx = state.currentFolderPath.findIndex((item) => item.id === folderId);
      if (existingIdx !== -1) {
        return {
          currentFolderId: folderId,
          currentFolderPath: state.currentFolderPath.slice(0, existingIdx + 1)
        };
      }
      return {
        currentFolderId: folderId,
        currentFolderPath: [...state.currentFolderPath, { id: folderId, name: folderName || 'Folder' }]
      };
    }),

  toggleStar: (fileId) =>
    set((state) => ({
      files: state.files.map((f) => (f.id === fileId ? { ...f, isStarred: !f.isStarred } : f))
    })),

  moveToTrash: (fileId) =>
    set((state) => ({
      files: state.files.map((f) => (f.id === fileId ? { ...f, isTrash: true } : f))
    })),

  restoreFromTrash: (fileId) =>
    set((state) => ({
      files: state.files.map((f) => (f.id === fileId ? { ...f, isTrash: false } : f))
    })),

  deletePermanently: (fileId) =>
    set((state) => ({
      files: state.files.filter((f) => f.id !== fileId)
    })),

  addFile: (file) =>
    set((state) => ({
      files: [file, ...state.files]
    })),

  addFolder: (name, color) =>
    set((state) => ({
      folders: [
        {
          id: `f-${Date.now()}`,
          name,
          color: color || '#3b82f6',
          isPinned: false,
          isTrash: false,
          parentFolderId: state.currentFolderId,
          itemCount: 0,
          createdAt: new Date().toISOString().split('T')[0]
        },
        ...state.folders
      ]
    })),

  setPreviewFile: (file) => set({ previewFile: file }),
  setInspectorFile: (file) => set({ inspectorFile: file }),
  setShareModalFile: (item) => set({ shareModalFile: item }),

  toggleFileSelection: (fileId) =>
    set((state) => {
      const exists = state.selectedFileIds.includes(fileId);
      return {
        selectedFileIds: exists
          ? state.selectedFileIds.filter((id) => id !== fileId)
          : [...state.selectedFileIds, fileId]
      };
    }),

  selectAllFiles: () => set((state) => ({ selectedFileIds: state.files.map((f) => f.id) })),
  clearSelection: () => set({ selectedFileIds: [] })
}));
