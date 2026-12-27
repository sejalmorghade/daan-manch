const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const env = require('../config/environment');

const UPLOAD_SUBDIRS = {
  verification: path.join('private', 'verifications'),
  donationPhotos: path.join('controlled', 'donations'),
  complaints: path.join('controlled', 'complaints'),
  profiles: path.join('controlled', 'profiles')
};

const ensureUploadDirs = () => {
  Object.values(UPLOAD_SUBDIRS).forEach((subdir) => {
    const fullPath = path.join(env.uploadStoragePath, subdir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  });
};

const generateSafeFileName = (originalName) => {
  const ext = path.extname(originalName).toLowerCase().replace(/[^a-z0-9.]/g, '');
  const uniqueId = crypto.randomBytes(16).toString('hex');
  return `${Date.now()}-${uniqueId}${ext}`;
};

const resolveStoredFilePath = (relativeFilePath) => {
  if (!relativeFilePath) return null;
  const resolvedBase = path.resolve(env.uploadStoragePath);
  const resolvedTarget = path.resolve(env.uploadStoragePath, relativeFilePath);
  // Prevent directory traversal
  if (!resolvedTarget.startsWith(resolvedBase + path.sep) && resolvedTarget !== resolvedBase) {
    return null;
  }
  return resolvedTarget;
};

const deleteFileSafely = (relativeFilePath) => {
  try {
    const fullPath = resolveStoredFilePath(relativeFilePath);
    if (fullPath && fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  } catch (err) {
    console.error('Failed to remove file:', err.message);
  }
};

module.exports = {
  UPLOAD_SUBDIRS,
  ensureUploadDirs,
  generateSafeFileName,
  resolveStoredFilePath,
  deleteFileSafely
};
