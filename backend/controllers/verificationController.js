const path = require('path');
const fs = require('fs');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');
const { sanitizeUser } = require('../utils/sanitize');
const { resolveStoredFilePath, UPLOAD_SUBDIRS, deleteFileSafely } = require('../utils/fileHelper');
const { createNotification, notifyAdmins } = require('../services/notificationService');

// GET /api/verifications/status (NGO / Beneficiary)
const getOwnVerificationStatus = asyncHandler(async (req, res) => {
  const user = req.user;
  const profile = user.role === 'ngo' ? user.ngoProfile : user.beneficiaryProfile;

  return sendResponse(res, 200, true, 'Verification status retrieved.', {
    role: user.role,
    accountStatus: user.accountStatus,
    verificationStatus: profile?.verificationStatus || 'pending',
    rejectionReason: profile?.rejectionReason || '',
    reviewedAt: profile?.reviewedAt || null,
    documents: (profile?.documents || []).map((doc) => ({
      _id: doc._id,
      documentType: doc.documentType,
      documentSubtype: doc.documentSubtype,
      fileName: doc.fileName,
      mimeType: doc.mimeType,
      size: doc.size,
      uploadedAt: doc.uploadedAt
    }))
  });
});

// GET /api/verifications/ngos (Admin)
const listNgoVerifications = asyncHandler(async (req, res) => {
  const { status, search, page = 1, limit = 20 } = req.query;
  const filter = { role: 'ngo' };

  if (status && ['pending', 'approved', 'rejected', 'suspended'].includes(status)) {
    filter['ngoProfile.verificationStatus'] = status;
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [
      { fullName: regex },
      { email: regex },
      { 'ngoProfile.organizationName': regex },
      { 'ngoProfile.registrationNumber': regex }
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [ngos, total] = await Promise.all([
    User.find(filter).select('-password').sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(filter)
  ]);

  return sendResponse(
    res,
    200,
    true,
    'NGO verification requests retrieved.',
    { ngos: ngos.map(sanitizeUser) },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

// GET /api/verifications/beneficiaries (Admin)
const listBeneficiaryVerifications = asyncHandler(async (req, res) => {
  const { status, search, page = 1, limit = 20 } = req.query;
  const filter = { role: 'beneficiary' };

  if (status && ['pending', 'approved', 'rejected', 'suspended'].includes(status)) {
    filter['beneficiaryProfile.verificationStatus'] = status;
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ fullName: regex }, { email: regex }, { phone: regex }];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [beneficiaries, total] = await Promise.all([
    User.find(filter).select('-password').sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(filter)
  ]);

  return sendResponse(
    res,
    200,
    true,
    'Beneficiary verification requests retrieved.',
    { beneficiaries: beneficiaries.map(sanitizeUser) },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

// GET /api/verifications/ngos/:userId or /beneficiaries/:userId (Admin)
const getVerificationDetails = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId).select('-password');
  if (!user || !['ngo', 'beneficiary'].includes(user.role)) {
    return sendResponse(res, 404, false, 'Recipient account not found.');
  }

  return sendResponse(res, 200, true, 'Verification details retrieved.', {
    user: sanitizeUser(user)
  });
});

// GET /api/verifications/documents/:userId/:docId (Owner or Admin ONLY)
const downloadVerificationDocument = asyncHandler(async (req, res) => {
  const { userId, docId } = req.params;

  const isAdmin = req.user.role === 'admin';
  const isOwner = req.user._id.toString() === userId;

  if (!isAdmin && !isOwner) {
    return sendResponse(res, 403, false, 'Access denied to private verification document.');
  }

  const targetUser = await User.findById(userId).select('role ngoProfile.documents beneficiaryProfile.documents');
  if (!targetUser || !['ngo', 'beneficiary'].includes(targetUser.role)) {
    return sendResponse(res, 404, false, 'User not found.');
  }

  const docs =
    targetUser.role === 'ngo'
      ? targetUser.ngoProfile?.documents || []
      : targetUser.beneficiaryProfile?.documents || [];

  const doc = docs.id(docId);
  if (!doc) {
    return sendResponse(res, 404, false, 'Verification document not found.');
  }

  const fullPath = resolveStoredFilePath(doc.filePath);
  if (!fullPath || !fs.existsSync(fullPath)) {
    return sendResponse(res, 404, false, 'Document file is unavailable on storage.');
  }

  res.setHeader('Content-Type', doc.mimeType || 'application/octet-stream');
  res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(doc.fileName)}"`);
  return res.sendFile(fullPath);
});

const handleVerificationDecision = async (req, res, expectedRole, targetStatus) => {
  const user = await User.findById(req.params.userId);
  if (!user || user.role !== expectedRole) {
    return sendResponse(res, 404, false, `${expectedRole.toUpperCase()} account not found.`);
  }

  const profileKey = expectedRole === 'ngo' ? 'ngoProfile' : 'beneficiaryProfile';
  const reason = req.body.reason ? String(req.body.reason).trim() : '';

  if (targetStatus === 'rejected' && !reason) {
    return sendResponse(res, 400, false, 'A rejection reason is required.');
  }

  user[profileKey].verificationStatus = targetStatus;
  user[profileKey].rejectionReason = targetStatus === 'rejected' ? reason : '';
  user[profileKey].reviewedBy = req.user._id;
  user[profileKey].reviewedAt = new Date();

  await user.save();

  const label = expectedRole === 'ngo' ? 'NGO' : 'Individual Beneficiary';
  let title = `${label} Verification Updated`;
  let message = '';
  let type = 'verification_approved';

  if (targetStatus === 'approved') {
    title = `${label} Account Approved`;
    message = `Congratulations! Your ${label} account has been verified and approved by the administrator. You can now receive and manage donation requests.`;
    type = 'verification_approved';
  } else if (targetStatus === 'rejected') {
    title = `${label} Verification Rejected`;
    message = `Your ${label} verification application was rejected. Reason: ${reason}`;
    type = 'verification_rejected';
  } else if (targetStatus === 'suspended') {
    title = `${label} Verification Suspended`;
    message = `Your ${label} verification status has been suspended by the administrator.${reason ? ` Reason: ${reason}` : ''}`;
    type = 'account_suspended';
  }

  await createNotification({
    recipientId: user._id,
    recipientEmail: user.email,
    recipientName: user.fullName,
    type,
    title,
    message,
    actionUrl: `/${expectedRole}/verification-status`
  });

  return sendResponse(res, 200, true, `${label} status updated to ${targetStatus}.`, {
    user: sanitizeUser(user)
  });
};

const approveNgo = asyncHandler((req, res) => handleVerificationDecision(req, res, 'ngo', 'approved'));
const rejectNgo = asyncHandler((req, res) => handleVerificationDecision(req, res, 'ngo', 'rejected'));
const suspendNgo = asyncHandler((req, res) => handleVerificationDecision(req, res, 'ngo', 'suspended'));

const approveBeneficiary = asyncHandler((req, res) =>
  handleVerificationDecision(req, res, 'beneficiary', 'approved')
);
const rejectBeneficiary = asyncHandler((req, res) =>
  handleVerificationDecision(req, res, 'beneficiary', 'rejected')
);
const suspendBeneficiary = asyncHandler((req, res) =>
  handleVerificationDecision(req, res, 'beneficiary', 'suspended')
);

// POST /api/verifications/documents (NGO / Beneficiary - submit or resubmit verification docs)
const resubmitVerificationDocuments = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user || !['ngo', 'beneficiary'].includes(user.role)) {
    return sendResponse(res, 403, false, 'Only NGO and Individual Beneficiary accounts can submit verification documents.');
  }

  const profileKey = user.role === 'ngo' ? 'ngoProfile' : 'beneficiaryProfile';
  const currentStatus = user[profileKey]?.verificationStatus || 'pending';

  const cleanup = (filesObj) => {
    if (!filesObj) return;
    Object.values(filesObj).forEach((arr) => {
      if (Array.isArray(arr)) {
        arr.forEach((f) => deleteFileSafely(path.join(UPLOAD_SUBDIRS.verification, f.filename)));
      }
    });
  };

  if (!['pending', 'rejected'].includes(currentStatus)) {
    cleanup(req.files);
    return sendResponse(
      res,
      400,
      false,
      `Cannot resubmit documents when verification status is "${currentStatus}".`
    );
  }

  const allowedFields =
    user.role === 'ngo'
      ? [
          'registration_certificate',
          'organization_pan',
          'address_proof',
          'representative_id',
          'authorization_letter'
        ]
      : ['identity_proof', 'address_proof'];

  const filesObj = req.files || {};
  const uploadedFields = allowedFields.filter((f) => Array.isArray(filesObj[f]) && filesObj[f].length > 0);

  if (uploadedFields.length === 0) {
    cleanup(filesObj);
    return sendResponse(res, 400, false, 'Please attach at least one valid verification document.');
  }

  const docs = user[profileKey].documents || [];
  const { identityDocumentType, addressDocumentType } = req.body || {};

  uploadedFields.forEach((field) => {
    const file = filesObj[field][0];
    let subtype = '';
    if (user.role === 'beneficiary' && field === 'identity_proof' && identityDocumentType) {
      subtype = identityDocumentType;
    } else if (user.role === 'beneficiary' && field === 'address_proof' && addressDocumentType) {
      subtype = addressDocumentType;
    }

    const existingIdx = docs.findIndex((d) => d.documentType === field);
    const newEntry = {
      documentType: field,
      documentSubtype: subtype || (existingIdx >= 0 ? docs[existingIdx].documentSubtype : ''),
      fileName: file.originalname,
      filePath: path.join(UPLOAD_SUBDIRS.verification, file.filename),
      mimeType: file.mimetype,
      size: file.size,
      uploadedAt: new Date()
    };

    if (existingIdx >= 0) {
      deleteFileSafely(docs[existingIdx].filePath);
      docs[existingIdx] = newEntry;
    } else {
      docs.push(newEntry);
    }
  });

  user[profileKey].documents = docs;
  user[profileKey].verificationStatus = 'pending';
  user[profileKey].rejectionReason = '';
  user[profileKey].reviewedBy = null;
  user[profileKey].reviewedAt = null;
  await user.save();

  await notifyAdmins({
    type: 'registration_submitted',
    title: 'Verification Documents Resubmitted',
    message: `${user.role === 'ngo' ? user.ngoProfile?.organizationName || user.fullName : user.fullName} resubmitted verification documents for review.`,
    actionUrl:
      user.role === 'ngo' ? '/admin/verifications/ngos' : '/admin/verifications/beneficiaries'
  });

  return sendResponse(res, 200, true, 'Verification documents submitted. Status is now Pending review.', {
    verificationStatus: user[profileKey].verificationStatus,
    documents: user[profileKey].documents.map((doc) => ({
      _id: doc._id,
      documentType: doc.documentType,
      documentSubtype: doc.documentSubtype,
      fileName: doc.fileName,
      mimeType: doc.mimeType,
      size: doc.size,
      uploadedAt: doc.uploadedAt
    }))
  });
});

module.exports = {
  getOwnVerificationStatus,
  resubmitVerificationDocuments,
  listNgoVerifications,
  listBeneficiaryVerifications,
  getVerificationDetails,
  downloadVerificationDocument,
  approveNgo,
  rejectNgo,
  suspendNgo,
  approveBeneficiary,
  rejectBeneficiary,
  suspendBeneficiary
};
