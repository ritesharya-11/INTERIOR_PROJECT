import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import cloudinary, { configureCloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsRoot = path.resolve(__dirname, '../../uploads');

if (!fs.existsSync(uploadsRoot)) {
  fs.mkdirSync(uploadsRoot, { recursive: true });
}

const allowedMimes = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'image/x-icon',
  'image/vnd.microsoft.icon',
]);

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (allowedMimes.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Unsupported file type: ${file.mimetype}`), false);
    }
  },
});

export const storeUploadedFile = async (file, folder = 'prikshita-interiors') => {
  configureCloudinary();

  if (isCloudinaryConfigured()) {
    try {
      return await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder,
            resource_type: 'image',
          },
          (err, result) => {
            if (err) return reject(err);
            resolve({
              url: result.secure_url,
              publicId: result.public_id,
              provider: 'cloudinary',
            });
          }
        );
        stream.end(file.buffer);
      });
    } catch (err) {
      console.warn('Cloudinary upload failed, falling back to local disk:', err?.message || err);
    }
  }

  // Local fallback storage under /uploads/<folder>
  const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, '');
  const targetDir = path.join(uploadsRoot, safeFolder);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  const ext = path.extname(file.originalname) || '.jpg';
  const baseName = path
    .basename(file.originalname, ext)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .slice(0, 40);
  const fileName = `${Date.now()}-${baseName}${ext}`;
  const fullPath = path.join(targetDir, fileName);
  await fs.promises.writeFile(fullPath, file.buffer);

  return {
    url: `/uploads/${safeFolder}/${fileName}`,
    publicId: `local:${safeFolder}/${fileName}`,
    provider: 'local',
  };
};

export const deleteStoredFile = async (publicId) => {
  if (!publicId) return;
  if (publicId.startsWith('local:')) {
    const relPath = publicId.replace(/^local:/, '');
    const fullPath = path.join(uploadsRoot, relPath);
    if (fs.existsSync(fullPath)) {
      await fs.promises.unlink(fullPath).catch(() => {});
    }
    return;
  }

  if (isCloudinaryConfigured()) {
    configureCloudinary();
    await cloudinary.uploader.destroy(publicId).catch(() => {});
  }
};
