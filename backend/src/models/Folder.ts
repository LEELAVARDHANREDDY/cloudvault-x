import mongoose, { Schema, Document } from 'mongoose';

export interface IFolder extends Document {
  name: string;
  user: mongoose.Types.ObjectId;
  parentFolder?: mongoose.Types.ObjectId | null;
  path: string; // e.g. "/Documents/Projects"
  color?: string;
  isPinned: boolean;
  isTrash: boolean;
  trashedAt?: Date;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const FolderSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    parentFolder: { type: Schema.Types.ObjectId, ref: 'Folder', default: null },
    path: { type: String, default: '/' },
    color: { type: String, default: '#3b82f6' },
    isPinned: { type: Boolean, default: false },
    isTrash: { type: Boolean, default: false },
    trashedAt: { type: Date },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model<IFolder>('Folder', FolderSchema);
