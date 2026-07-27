import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Folder from '../models/Folder';
import File from '../models/File';

export const getFolders = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    const { parentFolder, isTrash } = req.query;

    const filter: any = { user: userId };
    if (isTrash === 'true') {
      filter.isTrash = true;
    } else {
      filter.isTrash = false;
      filter.parentFolder = parentFolder ? (parentFolder === 'root' ? null : parentFolder) : null;
    }

    const folders = await Folder.find(filter).sort({ name: 1 });
    return res.status(200).json({ success: true, folders });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createFolder = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    const { name, parentFolder, color, tags } = req.body;

    if (!name) return res.status(400).json({ success: false, message: 'Folder name is required.' });

    let path = '/';
    if (parentFolder) {
      const parent = await Folder.findById(parentFolder);
      if (parent) {
        path = `${parent.path === '/' ? '' : parent.path}/${parent.name}`;
      }
    }

    const folder = await Folder.create({
      name,
      user: userId,
      parentFolder: parentFolder || null,
      path,
      color: color || '#3b82f6',
      tags: tags || []
    });

    if (req.user) {
      req.user.folderCount += 1;
      await req.user.save();
    }

    return res.status(201).json({ success: true, folder });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const renameFolder = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const folder = await Folder.findOne({ _id: id, user: req.user?._id });
    if (!folder) return res.status(404).json({ success: false, message: 'Folder not found.' });

    folder.name = name;
    await folder.save();

    return res.status(200).json({ success: true, folder });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteFolder = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const folder = await Folder.findOne({ _id: id, user: req.user?._id });
    if (!folder) return res.status(404).json({ success: false, message: 'Folder not found.' });

    folder.isTrash = true;
    folder.trashedAt = new Date();
    await folder.save();

    // Mark subfiles and subfolders as trash
    await File.updateMany({ folder: id, user: req.user?._id }, { isTrash: true, trashedAt: new Date() });
    await Folder.updateMany({ parentFolder: id, user: req.user?._id }, { isTrash: true, trashedAt: new Date() });

    return res.status(200).json({ success: true, message: 'Folder moved to trash.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
