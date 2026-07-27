import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import User from '../models/User';
import AuditLog from '../models/AuditLog';
import Activity from '../models/Activity';
import File from '../models/File';

export const getUsers = async (req: AuthRequest, res: Response) => {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: users.length, users });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateUserRoleAndQuota = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;
    const { role, storageLimit, status } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });

    if (role) user.role = role;
    if (storageLimit) user.storageLimit = Number(storageLimit);
    if (status) user.status = status;

    await user.save();

    await AuditLog.create({
      performedBy: req.user!._id,
      event: 'USER_SETTINGS_UPDATED',
      severity: 'medium',
      details: `Updated user ${user.email} (Role: ${user.role}, Status: ${user.status}, Storage: ${user.storageLimit} bytes)`,
      ipAddress: req.ip
    });

    return res.status(200).json({ success: true, user });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAuditLogs = async (req: AuthRequest, res: Response) => {
  try {
    const logs = await AuditLog.find().populate('performedBy', 'name email').sort({ createdAt: -1 }).limit(100);
    return res.status(200).json({ success: true, logs });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getSystemHealth = async (req: AuthRequest, res: Response) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ status: 'active' });
    const totalFiles = await File.countDocuments();
    
    const storageResult = await User.aggregate([
      { $group: { _id: null, totalUsed: { $sum: '$usedStorage' } } }
    ]);
    const totalUsedStorage = storageResult[0]?.totalUsed || 0;

    return res.status(200).json({
      success: true,
      health: {
        status: 'HEALTHY',
        uptimeSeconds: Math.floor(process.uptime()),
        awsS3Status: 'CONNECTED',
        databaseStatus: 'CONNECTED',
        totalUsers,
        activeUsers,
        totalFiles,
        totalUsedStorage,
        nodeVersion: process.version
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
