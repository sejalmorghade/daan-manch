const path = require('path');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');
const { generateToken, getCookieOptions } = require('../utils/generateToken');
const { COOKIE_NAME } = require('../middleware/authMiddleware');
const { generateCsrfToken, setCsrfCookie } = require('../middleware/csrfMiddleware');
const { sanitizeUser } = require('../utils/sanitize');
const { UPLOAD_SUBDIRS, deleteFileSafely } = require('../utils/fileHelper');
const { createNotification, notifyAdmins } = require('../services/notificationService');

const NGO_REQUIRED_DOC_FIELDS = [
  'registration_certificate',
  'organization_pan',
  'address_proof',
  'representative_id',
  'authorization_letter'
];

const BENEFICIARY_REQUIRED_DOC_FIELDS = ['identity_proof', 'address_proof'];

const issueSessionCookies = (res, user) => {
  const token = generateToken(user._id, user.role);
  res.cookie(COOKIE_NAME, token, getCookieOptions());
  const csrfToken = generateCsrfToken();
  setCsrfCookie(res, csrfToken);
  return csrfToken;
};

const buildDocMetadata = (file, documentType, documentSubtype = '') => ({
  documentType,
  documentSubtype,
  fileName: file.originalname,
  filePath: path.join(UPLOAD_SUBDIRS.verification, file.filename),
  mimeType: file.mimetype,
  size: file.size,
  uploadedAt: new Date()
});

const cleanupUploadedFiles = (filesObj) => {
  if (!filesObj) return;
  Object.values(filesObj).forEach((fileArr) => {
    if (Array.isArray(fileArr)) {
      fileArr.forEach((f) => {
        deleteFileSafely(path.join(UPLOAD_SUBDIRS.verification, f.filename));
      });
    }
  });
};

// GET /api/auth/csrf-token
const getCsrfToken = (req, res) => {
  const token = req.cookies?.['XSRF-TOKEN'] || generateCsrfToken();
  setCsrfCookie(res, token);
  return sendResponse(res, 200, true, 'CSRF token issued', { csrfToken: token });
};

// POST /api/auth/register/donor
const registerDonor = asyncHandler(async (req, res) => {
  const { fullName, email, phone, password } = req.body;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return sendResponse(res, 409, false, 'An account with this email address already exists.');
  }

  const existingPhone = await User.findOne({ phone: phone.trim() });
  if (existingPhone) {
    return sendResponse(res, 409, false, 'This mobile number is already registered with another account.');
  }

  const user = await User.create({
    fullName,
    email: email.toLowerCase(),
    phone,
    password,
    role: 'donor',
    accountStatus: 'active',
    donorProfile: {
      addresses: [],
      reminders: { enabled: false, intervalMonths: 3 }
    }
  });

  await createNotification({
    recipientId: user._id,
    recipientEmail: user.email,
    recipientName: user.fullName,
    type: 'registration_submitted',
    title: 'Welcome to Daan Manch!',
    message:
      'Your donor account has been created successfully. You can now add pickup addresses and create donations for verified NGOs and beneficiaries in Nagpur.',
    actionUrl: '/donor/dashboard'
  });

  const csrfToken = issueSessionCookies(res, user);
  return sendResponse(res, 201, true, 'Donor registration successful.', {
    user: sanitizeUser(user),
    csrfToken
  });
});

// POST /api/auth/register/ngo
const registerNgo = asyncHandler(async (req, res) => {
  const files = req.files || {};
  const {
    fullName,
    email,
    phone,
    password,
    organizationName,
    registrationType,
    registrationNumber,
    description,
    contactPerson,
    fullAddress,
    landmark,
    city,
    state,
    postalCode
  } = req.body;

  // Verify all 5 required NGO documents are present
  const missingDocs = NGO_REQUIRED_DOC_FIELDS.filter(
    (field) => !files[field] || files[field].length === 0
  );
  if (missingDocs.length > 0) {
    cleanupUploadedFiles(files);
    return sendResponse(
      res,
      400,
      false,
      `Missing required verification documents: ${missingDocs.join(', ')}`
    );
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    cleanupUploadedFiles(files);
    return sendResponse(res, 409, false, 'An account with this email address already exists.');
  }

  const existingPhone = await User.findOne({ phone: phone.trim() });
  if (existingPhone) {
    cleanupUploadedFiles(files);
    return sendResponse(res, 409, false, 'This mobile number is already registered with another account.');
  }

  const documents = NGO_REQUIRED_DOC_FIELDS.map((field) =>
    buildDocMetadata(files[field][0], field)
  );

  const user = await User.create({
    fullName,
    email: email.toLowerCase(),
    phone,
    password,
    role: 'ngo',
    accountStatus: 'active',
    ngoProfile: {
      organizationName,
      registrationType,
      registrationNumber,
      description: description || '',
      contactPerson,
      address: {
        fullAddress,
        landmark: landmark || '',
        city: city || 'Nagpur',
        state: state || 'Maharashtra',
        postalCode
      },
      documents,
      verificationStatus: 'pending'
    }
  });

  await createNotification({
    recipientId: user._id,
    recipientEmail: user.email,
    recipientName: user.fullName,
    type: 'registration_submitted',
    title: 'NGO Registration Submitted',
    message:
      'Your NGO registration and verification documents have been submitted. An administrator will review your application shortly.',
    actionUrl: '/ngo/verification-status'
  });

  await notifyAdmins({
    type: 'registration_submitted',
    title: 'New NGO Verification Request',
    message: `${organizationName} has registered and submitted verification documents for review.`,
    actionUrl: '/admin/verifications/ngos'
  });

  const csrfToken = issueSessionCookies(res, user);
  return sendResponse(
    res,
    201,
    true,
    'NGO registration submitted. Your account is pending administrator verification.',
    { user: sanitizeUser(user), csrfToken }
  );
});

// POST /api/auth/register/beneficiary
const registerBeneficiary = asyncHandler(async (req, res) => {
  const files = req.files || {};
  const {
    fullName,
    email,
    phone,
    password,
    purpose,
    fullAddress,
    landmark,
    city,
    state,
    postalCode,
    identityDocumentType,
    addressDocumentType
  } = req.body;

  const missingDocs = BENEFICIARY_REQUIRED_DOC_FIELDS.filter(
    (field) => !files[field] || files[field].length === 0
  );
  if (missingDocs.length > 0) {
    cleanupUploadedFiles(files);
    return sendResponse(
      res,
      400,
      false,
      `Missing required verification documents: ${missingDocs.join(', ')}`
    );
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    cleanupUploadedFiles(files);
    return sendResponse(res, 409, false, 'An account with this email address already exists.');
  }

  const existingPhone = await User.findOne({ phone: phone.trim() });
  if (existingPhone) {
    cleanupUploadedFiles(files);
    return sendResponse(res, 409, false, 'This mobile number is already registered with another account.');
  }

  const documents = [
    buildDocMetadata(files.identity_proof[0], 'identity_proof', identityDocumentType || ''),
    buildDocMetadata(files.address_proof[0], 'address_proof', addressDocumentType || '')
  ];

  const user = await User.create({
    fullName,
    email: email.toLowerCase(),
    phone,
    password,
    role: 'beneficiary',
    accountStatus: 'active',
    beneficiaryProfile: {
      purpose,
      address: {
        fullAddress,
        landmark: landmark || '',
        city: city || 'Nagpur',
        state: state || 'Maharashtra',
        postalCode
      },
      documents,
      verificationStatus: 'pending'
    }
  });

  await createNotification({
    recipientId: user._id,
    recipientEmail: user.email,
    recipientName: user.fullName,
    type: 'registration_submitted',
    title: 'Beneficiary Registration Submitted',
    message:
      'Your Individual Beneficiary registration and verification documents have been submitted for administrator review.',
    actionUrl: '/beneficiary/verification-status'
  });

  await notifyAdmins({
    type: 'registration_submitted',
    title: 'New Beneficiary Verification Request',
    message: `${fullName} has registered as an Individual Beneficiary and submitted documents for review.`,
    actionUrl: '/admin/verifications/beneficiaries'
  });

  const csrfToken = issueSessionCookies(res, user);
  return sendResponse(
    res,
    201,
    true,
    'Individual Beneficiary registration submitted. Your account is pending administrator verification.',
    { user: sanitizeUser(user), csrfToken }
  );
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    return sendResponse(res, 401, false, 'Invalid email or password.');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return sendResponse(res, 401, false, 'Invalid email or password.');
  }

  if (user.accountStatus === 'suspended') {
    return sendResponse(
      res,
      403,
      false,
      'Your account has been suspended. Please contact the administrator.'
    );
  }

  const csrfToken = issueSessionCookies(res, user);
  return sendResponse(res, 200, true, 'Login successful.', {
    user: sanitizeUser(user),
    csrfToken
  });
});

// POST /api/auth/logout
const logout = asyncHandler(async (req, res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: getCookieOptions().sameSite,
    secure: getCookieOptions().secure
  });
  return sendResponse(res, 200, true, 'Logged out successfully.');
});

// GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
  return sendResponse(res, 200, true, 'Authenticated user retrieved.', {
    user: sanitizeUser(req.user)
  });
});

module.exports = {
  getCsrfToken,
  registerDonor,
  registerNgo,
  registerBeneficiary,
  login,
  logout,
  getMe
};
