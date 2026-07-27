import mongoose, { Schema, Document } from 'mongoose';

export interface IActivity extends Document {
  user: mongoose.Types.ObjectId;
  action: 'upload' | 'download' | 'delete' | 'share' | 'login' | 'rename' | 'move' | 'restore';
  targetType: 'file' | 'folder' | 'user' | 'system';
  targetName: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

const ActivitySchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    action: {
      type: String,
      enum: ['upload', 'download', 'delete', 'share', 'login', 'rename', 'move', 'restore'],
      required: true
    },
    targetType: { type: String, enum: ['file', 'folder', 'user', 'system'], default: 'file' },
    targetName: { type: String, required: true },
    ipAddress: { type: String },
    userAgent: { type: String },
    metadata: { type: Schema.Types.Mixed }
  },
  { timestamps: true }
);

export default mongoose.model<IActivity>('Activity', ActivitySchema);
