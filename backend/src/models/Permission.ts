import mongoose, { Schema, Document } from 'mongoose';

export interface IPermission extends Document {
  name: string; // e.g. "files:write", "admin:all"
  description: string;
  module: 'files' | 'users' | 'analytics' | 'admin' | 'sharing';
}

const PermissionSchema: Schema = new Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  module: { type: String, enum: ['files', 'users', 'analytics', 'admin', 'sharing'], required: true }
});

export default mongoose.model<IPermission>('Permission', PermissionSchema);
