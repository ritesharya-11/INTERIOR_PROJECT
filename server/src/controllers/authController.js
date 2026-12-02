import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const sendAuthResponse = (admin, req, res, statusCode = 200) => {
  const token = signToken(admin._id);
  const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
  const originHost = req.headers.origin ? new URL(req.headers.origin).host : '';
  const isCrossSite = Boolean(originHost && req.headers.host && originHost !== req.headers.host);

  res.cookie('cms_token', token, {
    httpOnly: true,
    sameSite: isCrossSite && isHttps ? 'none' : 'lax',
    secure: isHttps,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(statusCode).json({
    success: true,
    token,
    admin: {
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      avatar: admin.avatar,
      isActive: admin.isActive,
      lastLogin: admin.lastLogin,
    },
  });
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!admin || !admin.isActive) {
      return res.status(401).json({ success: false, message: 'Invalid credentials or inactive account' });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    admin.lastLogin = new Date();
    await admin.save({ validateBeforeSave: false });
    sendAuthResponse(admin, req, res);
  } catch (error) {
    next(error);
  }
};

export const logout = (_req, res) => {
  res.clearCookie('cms_token');
  res.json({ success: true, message: 'Logged out successfully' });
};

export const getMe = async (req, res) => {
  res.json({ success: true, admin: req.admin });
};

export const updateProfile = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin._id).select('+password');
    if (!admin) return res.status(404).json({ success: false, message: 'Admin not found' });

    if (req.body.name) admin.name = req.body.name;
    if (req.body.avatar !== undefined) admin.avatar = req.body.avatar;
    if (req.body.newPassword) {
      if (!req.body.currentPassword) {
        return res.status(400).json({ success: false, message: 'Current password is required' });
      }
      const match = await admin.comparePassword(req.body.currentPassword);
      if (!match) {
        return res.status(400).json({ success: false, message: 'Current password is incorrect' });
      }
      admin.password = req.body.newPassword;
    }

    await admin.save();
    res.json({
      success: true,
      message: 'Profile updated',
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        avatar: admin.avatar,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const listAdmins = async (_req, res, next) => {
  try {
    const admins = await Admin.find().sort({ createdAt: -1 });
    res.json({ success: true, data: admins });
  } catch (error) {
    next(error);
  }
};

export const createAdmin = async (req, res, next) => {
  try {
    const { name, email, password, role, isActive } = req.body;
    const admin = await Admin.create({ name, email, password, role, isActive });
    res.status(201).json({
      success: true,
      message: 'Admin user created',
      data: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        isActive: admin.isActive,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdmin = async (req, res, next) => {
  try {
    const { name, role, isActive, password } = req.body;
    const admin = await Admin.findById(req.params.id).select('+password');
    if (!admin) return res.status(404).json({ success: false, message: 'Admin user not found' });

    if (String(admin._id) === String(req.admin._id) && isActive === false) {
      return res.status(400).json({ success: false, message: 'Cannot deactivate your own account' });
    }

    if (name !== undefined) admin.name = name;
    if (role !== undefined) admin.role = role;
    if (isActive !== undefined) admin.isActive = isActive;
    if (password) admin.password = password;

    await admin.save();
    res.json({ success: true, message: 'Admin user updated', data: admin });
  } catch (error) {
    next(error);
  }
};

export const deleteAdmin = async (req, res, next) => {
  try {
    if (String(req.params.id) === String(req.admin._id)) {
      return res.status(400).json({ success: false, message: 'Cannot delete your own account' });
    }
    const admin = await Admin.findByIdAndDelete(req.params.id);
    if (!admin) return res.status(404).json({ success: false, message: 'Admin user not found' });
    res.json({ success: true, message: 'Admin user deleted' });
  } catch (error) {
    next(error);
  }
};
