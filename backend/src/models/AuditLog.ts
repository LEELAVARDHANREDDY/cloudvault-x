import mongoose, { Schema, Document } from 'mongoose';

export interface IAuditLog extends Document {
  performedBy?: mongoose.Types.ObjectId;
  event: string; // e.g. "USER_ROLE_UPDATED", "QUOTA_CHANGED", "SYSTEM_BACKUP"
  severity: 'low' | 'medium' | 'high' | 'critical';
  details: string;
  ipAddress?: string;
  createdAt: Date;
}

const AuditLogSchema: Schema = new Schema(
  {
    performedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    event: { type: String, required: true },
    severity: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'low' },
    details: { type: String, required: true },
    ipAddress: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);
