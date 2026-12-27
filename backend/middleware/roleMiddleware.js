const sendResponse = require('../utils/sendResponse');

const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return sendResponse(res, 403, false, 'Access denied. Insufficient permissions.');
    }
    next();
  };
};

const requireApprovedRecipient = (req, res, next) => {
  if (!req.user) {
    return sendResponse(res, 401, false, 'Authentication required.');
  }

  if (!['ngo', 'beneficiary'].includes(req.user.role)) {
    return sendResponse(res, 403, false, 'Access denied.');
  }

  if (req.user.accountStatus !== 'active') {
    return sendResponse(res, 403, false, 'Account is not active.');
  }

  const verificationStatus =
    req.user.role === 'ngo'
      ? req.user.ngoProfile?.verificationStatus
      : req.user.beneficiaryProfile?.verificationStatus;

  if (verificationStatus !== 'approved') {
    return sendResponse(
      res,
      403,
      false,
      `Your account verification status is "${verificationStatus || 'pending'}". Only approved accounts can perform this action.`
    );
  }

  next();
};

module.exports = { allowRoles, requireApprovedRecipient };
