import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import File from '../models/File';
import Folder from '../models/Folder';
import Activity from '../models/Activity';
import { generatePresignedUploadUrl, generatePresignedDownloadUrl, deleteS3Object } from '../services/s3';

export const getFiles = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    const { folderId, isTrash, isStarred, category, search, tag } = req.query;

    const filter: any = { user: userId };

    if (isTrash === 'true') {
      filter.isTrash = true;
    } else {
      filter.isTrash = false;
      if (isStarred === 'true') filter.isStarred = true;
      if (folderId) filter.folder = folderId === 'root' ? null : folderId;
      if (category) filter.category = category;
      if (tag) filter.tags = tag;
      if (search) filter.name = { $regex: search as string, $options: 'i' };
    }

    const files = await File.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: files.length,
      files
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getPresignedUpload = async (req: AuthRequest, res: Response) => {
  try {
    const { fileName, mimeType, folderId } = req.body;
    const userId = req.user?._id;

    if (!fileName || !mimeType) {
      return res.status(400).json({ success: false, message: 'fileName and mimeType are required.' });
    }

    const timestamp = Date.now();
    const cleanFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
    const s3Key = `users/${userId}/${timestamp}_${cleanFileName}`;

    const presignedUrl = await generatePresignedUploadUrl(s3Key, mimeType);

    return res.status(200).json({
      success: true,
      presignedUrl,
      s3Key,
      s3Bucket: process.env.AWS_S3_BUCKET_NAME || 'cloudvault-x-enterprise-storage'
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createFileRecord = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!._id;
    const { name, mimeType, size, s3Key, s3Bucket, folderId, category, tags } = req.body;

    const extension = name.includes('.') ? name.split('.').pop().toLowerCase() : '';

    const newFile = await File.create({
      name,
      originalName: name,
      user: userId,
      folder: folderId || null,
      mimeType,
      extension,
      category: category || 'other',
      size: Number(size) || 0,
      s3Key,
      s3Bucket: s3Bucket || process.env.AWS_S3_BUCKET_NAME,
      tags: tags || []
    });

    req.user!.usedStorage += Number(size) || 0;
    req.user!.fileCount += 1;
    await req.user!.save();

    await Activity.create({
      user: userId,
      action: 'upload',
      targetType: 'file',
      targetName: name,
      ipAddress: req.ip
    });

    return res.status(201).json({ success: true, file: newFile });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getDownloadUrl = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const file = await File.findOne({ _id: id, user: req.user?._id });

    if (!file) {
      return res.status(404).json({ success: false, message: 'File not found.' });
    }

    const downloadUrl = await generatePresignedDownloadUrl(file.s3Key);
    file.downloadCount += 1;
    await file.save();

    await Activity.create({
      user: req.user?._id,
      action: 'download',
      targetType: 'file',
      targetName: file.name,
      ipAddress: req.ip
    });

    return res.status(200).json({ success: true, downloadUrl, file });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const toggleStar = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const file = await File.findOne({ _id: id, user: req.user?._id });

    if (!file) return res.status(404).json({ success: false, message: 'File not found.' });

    file.isStarred = !file.isStarred;
    await file.save();

    return res.status(200).json({ success: true, isStarred: file.isStarred, file });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const moveToTrash = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const file = await File.findOne({ _id: id, user: req.user?._id });

    if (!file) return res.status(404).json({ success: false, message: 'File not found.' });

    file.isTrash = true;
    file.trashedAt = new Date();
    await file.save();

    await Activity.create({
      user: req.user?._id,
      action: 'delete',
      targetType: 'file',
      targetName: file.name,
      ipAddress: req.ip
    });

    return res.status(200).json({ success: true, message: 'File moved to trash.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const restoreFromTrash = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const file = await File.findOne({ _id: id, user: req.user?._id });

    if (!file) return res.status(404).json({ success: false, message: 'File not found.' });

    file.isTrash = false;
    file.trashedAt = undefined;
    await file.save();

    return res.status(200).json({ success: true, message: 'File restored.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deletePermanently = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const file = await File.findOne({ _id: id, user: req.user?._id });

    if (!file) return res.status(404).json({ success: false, message: 'File not found.' });

    await deleteS3Object(file.s3Key);
    await file.deleteOne();

    if (req.user) {
      req.user.usedStorage = Math.max(0, req.user.usedStorage - file.size);
      req.user.fileCount = Math.max(0, req.user.fileCount - 1);
      await req.user.save();
    }

    return res.status(200).json({ success: true, message: 'File permanently deleted.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
