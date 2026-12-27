const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');
const { sanitizeUser } = require('../utils/sanitize');
const { addMonths } = require('../services/reminderService');

// GET /api/users/profile
const getProfile = asyncHandler(async (req, res) => {
  return sendResponse(res, 200, true, 'Profile fetched successfully.', {
    user: sanitizeUser(req.user)
  });
});

// PUT /api/users/profile
const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    return sendResponse(res, 404, false, 'User not found.');
  }

  const { fullName, phone, description, contactPerson, purpose } = req.body;

  if (phone !== undefined && phone.trim() !== user.phone) {
    const existingPhone = await User.findOne({ phone: phone.trim(), _id: { $ne: user._id } });
    if (existingPhone) {
      return sendResponse(res, 409, false, 'This mobile number is already registered with another account.');
    }
  }

  if (fullName !== undefined) user.fullName = fullName;
  if (phone !== undefined) user.phone = phone;

  if (user.role === 'ngo' && user.ngoProfile) {
    if (description !== undefined) user.ngoProfile.description = description;
    if (contactPerson !== undefined) user.ngoProfile.contactPerson = contactPerson;
  }

  if (user.role === 'beneficiary' && user.beneficiaryProfile) {
    if (purpose !== undefined) user.beneficiaryProfile.purpose = purpose;
  }

  await user.save();
  return sendResponse(res, 200, true, 'Profile updated successfully.', {
    user: sanitizeUser(user)
  });
});

// PUT /api/users/password
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+password');

  if (!user) {
    return sendResponse(res, 404, false, 'User not found.');
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    return sendResponse(res, 400, false, 'Current password is incorrect.');
  }

  user.password = newPassword;
  await user.save();

  return sendResponse(res, 200, true, 'Password changed successfully.');
});

// GET /api/users/addresses (Donor)
const getAddresses = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('donorProfile.addresses');
  return sendResponse(res, 200, true, 'Saved addresses retrieved.', {
    addresses: user?.donorProfile?.addresses || []
  });
});

// POST /api/users/addresses (Donor)
const addAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const { label, fullAddress, landmark, city, state, postalCode, isDefault } = req.body;

  if (!user.donorProfile) {
    user.donorProfile = { addresses: [], reminders: { enabled: false, intervalMonths: 3 } };
  }

  const shouldBeDefault = Boolean(isDefault) || user.donorProfile.addresses.length === 0;
  if (shouldBeDefault) {
    user.donorProfile.addresses.forEach((addr) => {
      addr.isDefault = false;
    });
  }

  user.donorProfile.addresses.push({
    label: label || 'Home',
    fullAddress,
    landmark: landmark || '',
    city: city || 'Nagpur',
    state: state || 'Maharashtra',
    postalCode,
    isDefault: shouldBeDefault
  });

  await user.save();
  return sendResponse(res, 201, true, 'Pickup address added successfully.', {
    addresses: user.donorProfile.addresses
  });
});

// PUT /api/users/addresses/:addressId (Donor)
const updateAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const address = user.donorProfile?.addresses?.id(req.params.addressId);

  if (!address) {
    return sendResponse(res, 404, false, 'Address not found.');
  }

  const { label, fullAddress, landmark, city, state, postalCode, isDefault } = req.body;

  if (isDefault) {
    user.donorProfile.addresses.forEach((addr) => {
      addr.isDefault = false;
    });
  }

  if (label !== undefined) address.label = label;
  if (fullAddress !== undefined) address.fullAddress = fullAddress;
  if (landmark !== undefined) address.landmark = landmark;
  if (city !== undefined) address.city = city;
  if (state !== undefined) address.state = state;
  if (postalCode !== undefined) address.postalCode = postalCode;
  if (isDefault !== undefined) address.isDefault = Boolean(isDefault);

  await user.save();
  return sendResponse(res, 200, true, 'Pickup address updated successfully.', {
    addresses: user.donorProfile.addresses
  });
});

// DELETE /api/users/addresses/:addressId (Donor)
const deleteAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const address = user.donorProfile?.addresses?.id(req.params.addressId);

  if (!address) {
    return sendResponse(res, 404, false, 'Address not found.');
  }

  const wasDefault = address.isDefault;
  address.deleteOne();

  if (wasDefault && user.donorProfile.addresses.length > 0) {
    user.donorProfile.addresses[0].isDefault = true;
  }

  await user.save();
  return sendResponse(res, 200, true, 'Pickup address deleted successfully.', {
    addresses: user.donorProfile.addresses
  });
});

// PUT /api/users/reminders (Donor)
const updateReminders = asyncHandler(async (req, res) => {
  const { enabled, intervalMonths } = req.body;
  const user = await User.findById(req.user._id);

  if (!user.donorProfile) {
    user.donorProfile = { addresses: [], reminders: {} };
  }

  const interval = intervalMonths || user.donorProfile.reminders?.intervalMonths || 3;
  user.donorProfile.reminders.enabled = Boolean(enabled);
  user.donorProfile.reminders.intervalMonths = interval;
  user.donorProfile.reminders.nextReminderAt = enabled ? addMonths(new Date(), interval) : null;

  await user.save();
  return sendResponse(res, 200, true, 'Reminder preferences updated successfully.', {
    reminders: user.donorProfile.reminders
  });
});

// GET /api/users/recipients (Donor - list eligible approved & active NGOs and Beneficiaries)
const getEligibleRecipients = asyncHandler(async (req, res) => {
  const { type, search } = req.query;

  const baseFilter = {
    accountStatus: 'active',
    $or: [
      { role: 'ngo', 'ngoProfile.verificationStatus': 'approved' },
      { role: 'beneficiary', 'beneficiaryProfile.verificationStatus': 'approved' }
    ]
  };

  if (type === 'ngo') {
    delete baseFilter.$or;
    baseFilter.role = 'ngo';
    baseFilter['ngoProfile.verificationStatus'] = 'approved';
  } else if (type === 'beneficiary') {
    delete baseFilter.$or;
    baseFilter.role = 'beneficiary';
    baseFilter['beneficiaryProfile.verificationStatus'] = 'approved';
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    baseFilter.$and = [
      {
        $or: [
          { fullName: regex },
          { 'ngoProfile.organizationName': regex },
          { 'ngoProfile.address.city': regex },
          { 'beneficiaryProfile.address.city': regex }
        ]
      }
    ];
  }

  // Only return public-safe recipient details needed for selection
  const users = await User.find(baseFilter).select(
    'fullName role ngoProfile.organizationName ngoProfile.registrationType ngoProfile.description ngoProfile.address.city ngoProfile.address.state ngoProfile.address.landmark ngoProfile.verificationStatus beneficiaryProfile.purpose beneficiaryProfile.address.city beneficiaryProfile.address.state beneficiaryProfile.address.landmark beneficiaryProfile.verificationStatus'
  );

  const recipients = users.map((u) => ({
    _id: u._id,
    role: u.role,
    displayName: u.role === 'ngo' ? u.ngoProfile?.organizationName : u.fullName,
    registrationType: u.role === 'ngo' ? u.ngoProfile?.registrationType : null,
    description: u.role === 'ngo' ? u.ngoProfile?.description : u.beneficiaryProfile?.purpose,
    city: u.role === 'ngo' ? u.ngoProfile?.address?.city : u.beneficiaryProfile?.address?.city,
    state: u.role === 'ngo' ? u.ngoProfile?.address?.state : u.beneficiaryProfile?.address?.state,
    landmark:
      u.role === 'ngo' ? u.ngoProfile?.address?.landmark : u.beneficiaryProfile?.address?.landmark
  }));

  return sendResponse(res, 200, true, 'Eligible recipients retrieved.', { recipients });
});

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  updateReminders,
  getEligibleRecipients
};
