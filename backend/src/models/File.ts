import mongoose, { Schema, Document } from 'mongoose';

export interface IFile extends Document {
  name: string;
  originalName: string;
  user: mongoose.Types.ObjectId;
  folder?: mongoose.Types.ObjectId | null;
  mimeType: string;
  extension: string;
  category: 'document' | 'image' | 'video' | 'audio' | 'archive' | 'other';
  size: number; // in bytes
  s3Key: string;
  s3Bucket: string;
  url?: string;
  isStarred: boolean;
  isPinned: boolean;
  isTrash: boolean;
  trashedAt?: Date;
  downloadCount: number;
  tags: string[];
  metadata?: Record<string, any>;
  checksum?: string;
  createdAt: Date;
  updatedAt: Date;
}

const FileSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    originalName: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    folder: { type: Schema.Types.ObjectId, ref: 'Folder', default: null },
    mimeType: { type: String, required: true },
    extension: { type: String, required: true },
    category: {
      type: String,
      enum: ['document', 'image', 'video', 'audio', 'archive', 'other'],
      default: 'other'
    },
    size: { type: Number, required: true },
    s3Key: { type: String, required: true },
    s3Bucket: { type: String, required: true },
    url: { type: String },
    isStarred: { type: Boolean, default: false },
    isPinned: { type: Boolean, default: false },
    isTrash: { type: Boolean, default: false },
    trashedAt: { type: Date },
    downloadCount: { type: Number, default: 0 },
    tags: [{ type: String }],
    metadata: { type: Schema.Types.Mixed },
    checksum: { type: String }
  },
  { timestamps: true }
);

FileSchema.index({ name: 'text', tags: 'text' });

export default mongoose.model<IFile>('File', FileSchema);
