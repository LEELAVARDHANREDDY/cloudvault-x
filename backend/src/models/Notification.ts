import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
  user: mongoose.Types.ObjectId;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'security';
  isRead: boolean;
  actionUrl?: string;
  createdAt: Date;
}

const NotificationSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['info', 'success', 'warning', 'error', 'security'], default: 'info' },
    isRead: { type: Boolean, default: false },
    actionUrl: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model<INotification>('Notification', NotificationSchema);
