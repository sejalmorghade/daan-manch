const User = require('../models/User');
const Donation = require('../models/Donation');
const Complaint = require('../models/Complaint');
const Feedback = require('../models/Feedback');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');
const { sanitizeUser } = require('../utils/sanitize');
const { createNotification } = require('../services/notificationService');

// GET /api/admin/dashboard
const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalDonors,
    totalNgos,
    totalBeneficiaries,
    pendingNgos,
    pendingBeneficiaries,
    totalDonations,
    pendingRequests,
    collectedDonations,
    distributedDonations,
    pendingComplaints,
    recentDonations
  ] = await Promise.all([
    User.countDocuments({ role: 'donor' }),
    User.countDocuments({ role: 'ngo' }),
    User.countDocuments({ role: 'beneficiary' }),
    User.countDocuments({ role: 'ngo', 'ngoProfile.verificationStatus': 'pending' }),
    User.countDocuments({ role: 'beneficiary', 'beneficiaryProfile.verificationStatus': 'pending' }),
    Donation.countDocuments(),
    Donation.countDocuments({ requestStatus: 'pending' }),
    Donation.countDocuments({ currentProgress: 'collected' }),
    Donation.countDocuments({ currentProgress: 'distributed' }),
    Complaint.countDocuments({ status: 'pending' }),
    Donation.find()
      .populate('donor', 'fullName')
      .populate('recipient', 'fullName role ngoProfile.organizationName')
      .sort({ createdAt: -1 })
      .limit(5)
  ]);

  return sendResponse(res, 200, true, 'Admin dashboard statistics retrieved.', {
    stats: {
      totalDonors,
      totalNgos,
      totalBeneficiaries,
      pendingVerifications: pendingNgos + pendingBeneficiaries,
      pendingNgos,
      pendingBeneficiaries,
      totalDonations,
      pendingRequests,
      collectedDonations,
      distributedDonations,
      pendingComplaints
    },
    recentDonations
  });
});

// GET /api/admin/users
const listUsers = asyncHandler(async (req, res) => {
  const { role, accountStatus, search, page = 1, limit = 20 } = req.query;
  const filter = {};

  if (role && ['donor', 'ngo', 'beneficiary', 'admin'].includes(role)) {
    filter.role = role;
  } else {
    filter.role = { $ne: 'admin' };
  }

  if (accountStatus && ['active', 'suspended'].includes(accountStatus)) {
    filter.accountStatus = accountStatus;
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [
      { fullName: regex },
      { email: regex },
      { phone: regex },
      { 'ngoProfile.organizationName': regex }
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [users, total] = await Promise.all([
    User.find(filter).select('-password').sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(filter)
  ]);

  return sendResponse(
    res,
    200,
    true,
    'Users retrieved.',
    { users: users.map(sanitizeUser) },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

// GET /api/admin/users/:userId
const getUserDetails = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId).select('-password');
  if (!user) {
    return sendResponse(res, 404, false, 'User not found.');
  }

  let donationHistory = [];
  if (user.role === 'donor') {
    donationHistory = await Donation.find({ donor: user._id })
      .populate('recipient', 'fullName role ngoProfile.organizationName')
      .sort({ createdAt: -1 })
      .limit(20);
  } else if (['ngo', 'beneficiary'].includes(user.role)) {
    donationHistory = await Donation.find({ recipient: user._id })
      .populate('donor', 'fullName')
      .sort({ createdAt: -1 })
      .limit(20);
  }

  return sendResponse(res, 200, true, 'User details retrieved.', {
    user: sanitizeUser(user),
    donationHistory
  });
});

// PATCH /api/admin/users/:userId/status
const updateUserAccountStatus = asyncHandler(async (req, res) => {
  const { accountStatus } = req.body;
  if (!['active', 'suspended'].includes(accountStatus)) {
    return sendResponse(res, 400, false, 'Invalid account status. Must be active or suspended.');
  }

  const user = await User.findById(req.params.userId);
  if (!user) {
    return sendResponse(res, 404, false, 'User not found.');
  }

  if (user.role === 'admin') {
    return sendResponse(res, 403, false, 'Cannot suspend or modify an admin account status here.');
  }

  user.accountStatus = accountStatus;
  await user.save();

  await createNotification({
    recipientId: user._id,
    recipientEmail: user.email,
    recipientName: user.fullName,
    type: accountStatus === 'suspended' ? 'account_suspended' : 'account_reactivated',
    title: accountStatus === 'suspended' ? 'Account Suspended' : 'Account Reactivated',
    message:
      accountStatus === 'suspended'
        ? 'Your Daan Manch account has been suspended by an administrator.'
        : 'Your Daan Manch account has been reactivated by an administrator.'
  });

  return sendResponse(res, 200, true, `User account status updated to ${accountStatus}.`, {
    user: sanitizeUser(user)
  });
});

// GET /api/admin/donations
const monitorDonations = asyncHandler(async (req, res) => {
  const { requestStatus, progress, search, page = 1, limit = 20 } = req.query;
  const filter = {};

  if (requestStatus) filter.requestStatus = requestStatus;
  if (progress) filter.currentProgress = progress;
  if (search && search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.donationRef = regex;
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [donations, total] = await Promise.all([
    Donation.find(filter)
      .populate('donor', 'fullName email phone')
      .populate('recipient', 'fullName email role ngoProfile.organizationName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Donation.countDocuments(filter)
  ]);

  return sendResponse(
    res,
    200,
    true,
    'Platform donations retrieved.',
    { donations },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

// GET /api/admin/reports
const getPlatformReports = asyncHandler(async (req, res) => {
  const [
    donationsByProgress,
    donationsByRequestStatus,
    donationsByRecipientRole,
    userRoleCounts,
    ngoVerificationCounts,
    beneficiaryVerificationCounts,
    complaintStatusCounts,
    feedbackAgg
  ] = await Promise.all([
    Donation.aggregate([{ $group: { _id: '$currentProgress', count: { $sum: 1 } } }]),
    Donation.aggregate([{ $group: { _id: '$requestStatus', count: { $sum: 1 } } }]),
    Donation.aggregate([{ $group: { _id: '$recipientRole', count: { $sum: 1 } } }]),
    User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }]),
    User.aggregate([
      { $match: { role: 'ngo' } },
      { $group: { _id: '$ngoProfile.verificationStatus', count: { $sum: 1 } } }
    ]),
    User.aggregate([
      { $match: { role: 'beneficiary' } },
      { $group: { _id: '$beneficiaryProfile.verificationStatus', count: { $sum: 1 } } }
    ]),
    Complaint.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Feedback.aggregate([
      {
        $group: {
          _id: null,
          totalFeedbacks: { $sum: 1 },
          averageRating: { $avg: '$rating' }
        }
      }
    ])
  ]);

  const toMap = (arr) =>
    arr.reduce((acc, item) => {
      acc[item._id || 'unknown'] = item.count;
      return acc;
    }, {});

  const fb = feedbackAgg[0] || { totalFeedbacks: 0, averageRating: 0 };

  return sendResponse(res, 200, true, 'Platform reports generated.', {
    reports: {
      donations: {
        byProgress: toMap(donationsByProgress),
        byRequestStatus: toMap(donationsByRequestStatus),
        byRecipientRole: toMap(donationsByRecipientRole)
      },
      users: {
        byRole: toMap(userRoleCounts)
      },
      verifications: {
        ngo: toMap(ngoVerificationCounts),
        beneficiary: toMap(beneficiaryVerificationCounts)
      },
      complaints: {
        byStatus: toMap(complaintStatusCounts)
      },
      feedback: {
        totalFeedbacks: fb.totalFeedbacks,
        averageRating: Number((fb.averageRating || 0).toFixed(2))
      }
    }
  });
});

// GET /api/admin/profile
const getAdminProfile = asyncHandler(async (req, res) => {
  return sendResponse(res, 200, true, 'Admin profile retrieved.', {
    user: sanitizeUser(req.user)
  });
});

// PUT /api/admin/profile
const updateAdminProfile = asyncHandler(async (req, res) => {
  const { fullName, phone } = req.body;
  const user = await User.findById(req.user._id);

  if (fullName !== undefined) user.fullName = fullName.trim();
  if (phone !== undefined) user.phone = phone.trim();

  await user.save();
  return sendResponse(res, 200, true, 'Admin profile updated.', {
    user: sanitizeUser(user)
  });
});

module.exports = {
  getDashboardStats,
  listUsers,
  getUserDetails,
  updateUserAccountStatus,
  monitorDonations,
  getPlatformReports,
  getAdminProfile,
  updateAdminProfile
};
