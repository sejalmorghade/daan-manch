const fs = require('fs');
const path = require('path');
const multer = require('multer');
const env = require('../config/environment');
const { UPLOAD_SUBDIRS, ensureUploadDirs, generateSafeFileName } = require('../utils/fileHelper');

ensureUploadDirs();

const DOC_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
const IMAGE_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

const DOC_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

const createDiskStorage = (subdir) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      ensureUploadDirs();
      cb(null, path.join(env.uploadStoragePath, subdir));
    },
    filename: (req, file, cb) => {
      cb(null, generateSafeFileName(file.originalname));
    }
  });

const createFileFilter = (allowedMimes, allowedExts) => (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (!allowedMimes.includes(file.mimetype) || !allowedExts.includes(ext)) {
    const err = new Error(
      `Unsupported file type. Allowed formats: ${allowedExts.join(', ')}`
    );
    err.statusCode = 400;
    return cb(err, false);
  }
  cb(null, true);
};

const MAX_DOC_SIZE = 5 * 1024 * 1024; // 5 MB
const MAX_IMAGE_SIZE = 3 * 1024 * 1024; // 3 MB

const uploadVerificationDocs = multer({
  storage: createDiskStorage(UPLOAD_SUBDIRS.verification),
  fileFilter: createFileFilter(DOC_MIME_TYPES, DOC_EXTENSIONS),
  limits: { fileSize: MAX_DOC_SIZE, files: 10 }
});

const uploadDonationPhotos = multer({
  storage: createDiskStorage(UPLOAD_SUBDIRS.donationPhotos),
  fileFilter: createFileFilter(IMAGE_MIME_TYPES, IMAGE_EXTENSIONS),
  limits: { fileSize: MAX_IMAGE_SIZE, files: 10 }
});

const uploadComplaintAttachment = multer({
  storage: createDiskStorage(UPLOAD_SUBDIRS.complaints),
  fileFilter: createFileFilter(DOC_MIME_TYPES, DOC_EXTENSIONS),
  limits: { fileSize: MAX_DOC_SIZE, files: 1 }
});

const uploadProfileImage = multer({
  storage: createDiskStorage(UPLOAD_SUBDIRS.profiles),
  fileFilter: createFileFilter(IMAGE_MIME_TYPES, IMAGE_EXTENSIONS),
  limits: { fileSize: MAX_IMAGE_SIZE, files: 1 }
});

const hasValidMagicBytes = (filePath, mimeType) => {
  try {
    const fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(12);
    fs.readSync(fd, buf, 0, 12, 0);
    fs.closeSync(fd);

    if (mimeType === 'application/pdf') {
      return buf.subarray(0, 4).toString('ascii') === '%PDF';
    }
    if (mimeType === 'image/jpeg' || mimeType === 'image/jpg') {
      return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    }
    if (mimeType === 'image/png') {
      return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
    }
    if (mimeType === 'image/webp') {
      return buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP';
    }
    return false;
  } catch {
    return false;
  }
};

const collectMulterFiles = (req) => {
  const list = [];
  if (req.file) list.push(req.file);
  if (Array.isArray(req.files)) list.push(...req.files);
  else if (req.files && typeof req.files === 'object') {
    Object.values(req.files).forEach((arr) => {
      if (Array.isArray(arr)) list.push(...arr);
    });
  }
  return list;
};

const validateUploadedMagicBytes = (req, res, next) => {
  const files = collectMulterFiles(req);
  for (const file of files) {
    if (!hasValidMagicBytes(file.path, file.mimetype)) {
      files.forEach((f) => {
        try {
          if (fs.existsSync(f.path)) fs.unlinkSync(f.path);
        } catch {
          // ignore cleanup failure
        }
      });
      return res.status(400).json({
        success: false,
        message: `Uploaded file "${file.originalname}" content does not match a valid supported format.`
      });
    }
  }
  next();
};

module.exports = {
  uploadVerificationDocs,
  uploadDonationPhotos,
  uploadComplaintAttachment,
  uploadProfileImage,
  validateUploadedMagicBytes
};
