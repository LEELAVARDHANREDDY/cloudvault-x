import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  avatar?: string;
  role: 'super_admin' | 'admin' | 'user' | 'guest';
  isEmailVerified: boolean;
  twoFactorEnabled: boolean;
  twoFactorSecret?: string;
  storageLimit: number; // in bytes (e.g. 50GB = 53687091200)
  usedStorage: number;  // in bytes
  fileCount: number;
  folderCount: number;
  status: 'active' | 'suspended' | 'pending';
  lastLoginAt?: Date;
  refreshToken?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    avatar: { type: String, default: '' },
    role: { type: String, enum: ['super_admin', 'admin', 'user', 'guest'], default: 'user' },
    isEmailVerified: { type: Boolean, default: false },
    twoFactorEnabled: { type: Boolean, default: false },
    twoFactorSecret: { type: String },
    storageLimit: { type: Number, default: 53687091200 }, // Default 50 GB
    usedStorage: { type: Number, default: 0 },
    fileCount: { type: Number, default: 0 },
    folderCount: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'suspended', 'pending'], default: 'active' },
    lastLoginAt: { type: Date },
    refreshToken: { type: String },
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date }
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);
