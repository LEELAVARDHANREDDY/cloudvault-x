import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import SharedLink from '../models/SharedLink';
import File from '../models/File';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import qrcode from 'qrcode';

export const createShareLink = async (req: AuthRequest, res: Response) => {
  try {
    const { fileId, folderId, password, expiresAt, maxDownloads, isPublic } = req.body;
    const userId = req.user!._id;

    const shareToken = crypto.randomBytes(16).toString('hex');
    let passwordHash: string | undefined;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      passwordHash = await bcrypt.hash(password, salt);
    }

    const shareUrl = `${req.protocol}://${req.get('host')}/shared/${shareToken}`;
    const qrCodeUrl = await qrcode.toDataURL(shareUrl);

    const link = await SharedLink.create({
      file: fileId || undefined,
      folder: folderId || undefined,
      createdBy: userId,
      shareToken,
      isPublic: isPublic !== false,
      passwordHash,
      expiresAt: expiresAt ? new Date(expiresAt) : undefined,
      maxDownloads: maxDownloads ? Number(maxDownloads) : undefined,
      qrCodeUrl
    });

    return res.status(201).json({
      success: true,
      shareLink: {
        id: link._id,
        shareToken: link.shareToken,
        shareUrl,
        qrCodeUrl,
        expiresAt: link.expiresAt,
        maxDownloads: link.maxDownloads,
        hasPassword: !!password
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getSharedContent = async (req: Request, res: Response) => {
  try {
    const { token } = req.params;
    const { password } = req.query;

    const link = await SharedLink.findOne({ shareToken: token, isActive: true }).populate('file folder');
    if (!link) {
      return res.status(404).json({ success: false, message: 'Shared link not found or expired.' });
    }

    if (link.expiresAt && new Date() > new Date(link.expiresAt)) {
      return res.status(410).json({ success: false, message: 'This shared link has expired.' });
    }

    if (link.maxDownloads && link.currentDownloads >= link.maxDownloads) {
      return res.status(410).json({ success: false, message: 'Download limit reached for this link.' });
    }

    if (link.passwordHash) {
      if (!password) {
        return res.status(401).json({ success: false, requiresPassword: true, message: 'Password required to view content.' });
      }

      const match = await bcrypt.compare(password as string, link.passwordHash);
      if (!match) {
        return res.status(401).json({ success: false, requiresPassword: true, message: 'Incorrect password.' });
      }
    }

    link.accessCount += 1;
    await link.save();

    return res.status(200).json({
      success: true,
      content: link.file || link.folder,
      type: link.file ? 'file' : 'folder'
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
