import mongoose, { Schema, Document } from 'mongoose';

export interface ISharedLink extends Document {
  file?: mongoose.Types.ObjectId;
  folder?: mongoose.Types.ObjectId;
  createdBy: mongoose.Types.ObjectId;
  shareToken: string;
  isPublic: boolean;
  passwordHash?: string;
  expiresAt?: Date;
  maxDownloads?: number;
  currentDownloads: number;
  accessCount: number;
  allowedEmails?: string[];
  qrCodeUrl?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SharedLinkSchema: Schema = new Schema(
  {
    file: { type: Schema.Types.ObjectId, ref: 'File' },
    folder: { type: Schema.Types.ObjectId, ref: 'Folder' },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    shareToken: { type: String, required: true, unique: true, index: true },
    isPublic: { type: Boolean, default: true },
    passwordHash: { type: String },
    expiresAt: { type: Date },
    maxDownloads: { type: Number },
    currentDownloads: { type: Number, default: 0 },
    accessCount: { type: Number, default: 0 },
    allowedEmails: [{ type: String }],
    qrCodeUrl: { type: String },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model<ISharedLink>('SharedLink', SharedLinkSchema);
