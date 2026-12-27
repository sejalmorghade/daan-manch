const path = require('path');
const fs = require('fs');
const Donation = require('../models/Donation');
const User = require('../models/User');
const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');
const Feedback = require('../models/Feedback');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');
const { generateReferenceCode } = require('../utils/sanitize');
const { UPLOAD_SUBDIRS, resolveStoredFilePath, deleteFileSafely } = require('../utils/fileHelper');
const { createNotification } = require('../services/notificationService');

const parseJsonField = (val, fallback = null) => {
  if (typeof val === 'string') {
    try {
      return JSON.parse(val);
    } catch {
      return fallback;
    }
  }
  return val ?? fallback;
};

const cleanupDonationPhotos = (files) => {
  if (!Array.isArray(files)) return;
  files.forEach((f) => deleteFileSafely(path.join(UPLOAD_SUBDIRS.donationPhotos, f.filename)));
};

// POST /api/donations (Donor)
const createDonation = asyncHandler(async (req, res) => {
  const files = req.files || [];

  // Reject if multiple recipients are passed
  if (Array.isArray(req.body.recipientId) || Array.isArray(req.body.recipients)) {
    cleanupDonationPhotos(files);
    return sendResponse(res, 400, false, 'Exactly one recipient must be selected per donation.');
  }

  const recipientId = req.body.recipientId;
  const itemsRaw = parseJsonField(req.body.items, []);
  const pickupAddressRaw = parseJsonField(req.body.pickupAddress, null);
  const preferredPickupRaw = parseJsonField(req.body.preferredPickup, null);

  if (!recipientId) {
    cleanupDonationPhotos(files);
    return sendResponse(res, 400, false, 'Please select a verified NGO or Individual Beneficiary.');
  }

  if (!Array.isArray(itemsRaw) || itemsRaw.length === 0) {
    cleanupDonationPhotos(files);
    return sendResponse(res, 400, false, 'At least one donation item is required.');
  }

  if (!pickupAddressRaw || !pickupAddressRaw.fullAddress || !pickupAddressRaw.postalCode) {
    cleanupDonationPhotos(files);
    return sendResponse(res, 400, false, 'A valid pickup address is required.');
  }

  if (!pickupAddressRaw.city || pickupAddressRaw.city.trim().toLowerCase() !== 'nagpur') {
    cleanupDonationPhotos(files);
    return sendResponse(res, 400, false, 'Pickup location must be within Nagpur (Phase 1 active city).');
  }

  if (!preferredPickupRaw || !preferredPickupRaw.date || !preferredPickupRaw.timeSlot) {
    cleanupDonationPhotos(files);
    return sendResponse(res, 400, false, 'Preferred pickup date and time slot are required.');
  }

  // Validate recipient eligibility
  const recipient = await User.findById(recipientId);
  if (!recipient || !['ngo', 'beneficiary'].includes(recipient.role)) {
    cleanupDonationPhotos(files);
    return sendResponse(res, 404, false, 'Selected recipient not found.');
  }

  if (!recipient.isEligibleRecipient()) {
    cleanupDonationPhotos(files);
    return sendResponse(
      res,
      400,
      false,
      'Selected recipient is not approved or active to receive donations.'
    );
  }

  // Validate items against active categories & subcategories
  const validatedItems = [];
  for (let i = 0; i < itemsRaw.length; i += 1) {
    const item = itemsRaw[i];
    if (!item.category || !item.subcategory || !item.itemName || !item.quantity || !item.unit || !item.condition) {
      cleanupDonationPhotos(files);
      return sendResponse(res, 400, false, `Item #${i + 1} is missing required fields.`);
    }

    if (Number(item.quantity) <= 0) {
      cleanupDonationPhotos(files);
      return sendResponse(res, 400, false, `Item #${i + 1} quantity must be greater than zero.`);
    }

    const [cat, sub] = await Promise.all([
      Category.findById(item.category),
      Subcategory.findById(item.subcategory)
    ]);

    if (!cat || !cat.isActive) {
      cleanupDonationPhotos(files);
      return sendResponse(res, 400, false, `Selected category for item #${i + 1} is invalid or inactive.`);
    }

    if (!sub || !sub.isActive || sub.category.toString() !== cat._id.toString()) {
      cleanupDonationPhotos(files);
      return sendResponse(
        res,
        400,
        false,
        `Selected subcategory for item #${i + 1} is invalid, inactive, or does not belong to the selected category.`
      );
    }

    // Match optional uploaded photo by index (field photo_0, photo_1 or sequential)
    const matchedFile =
      files.find((f) => f.fieldname === `photo_${i}`) || (files[i] && files[i].fieldname === 'photos' ? files[i] : null);

    validatedItems.push({
      category: cat._id,
      categoryName: cat.name,
      subcategory: sub._id,
      subcategoryName: sub.name,
      itemName: String(item.itemName).trim(),
      quantity: Number(item.quantity),
      unit: item.unit,
      condition: item.condition,
      description: item.description ? String(item.description).trim() : '',
      photo: matchedFile
        ? {
            fileName: matchedFile.originalname,
            filePath: path.join(UPLOAD_SUBDIRS.donationPhotos, matchedFile.filename),
            mimeType: matchedFile.mimetype,
            uploadedAt: new Date()
          }
        : undefined
    });
  }

  const donationRef = generateReferenceCode('DM');

  const donation = await Donation.create({
    donationRef,
    donor: req.user._id,
    recipient: recipient._id,
    recipientRole: recipient.role,
    items: validatedItems,
    pickupAddress: {
      fullAddress: String(pickupAddressRaw.fullAddress).trim(),
      landmark: pickupAddressRaw.landmark ? String(pickupAddressRaw.landmark).trim() : '',
      city: String(pickupAddressRaw.city).trim(),
      state: pickupAddressRaw.state ? String(pickupAddressRaw.state).trim() : 'Maharashtra',
      postalCode: String(pickupAddressRaw.postalCode).trim()
    },
    preferredPickup: {
      date: new Date(preferredPickupRaw.date),
      timeSlot: String(preferredPickupRaw.timeSlot).trim()
    },
    requestStatus: 'pending',
    currentProgress: 'donation_created',
    statusHistory: [
      {
        status: 'donation_created',
        updatedBy: req.user._id,
        updatedAt: new Date(),
        note: 'Donation request submitted by donor.'
      }
    ]
  });

  const actionUrl =
    recipient.role === 'ngo'
      ? `/ngo/requests/${donation._id}`
      : `/beneficiary/requests/${donation._id}`;

  await createNotification({
    recipientId: recipient._id,
    recipientEmail: recipient.email,
    recipientName: recipient.fullName,
    type: 'donation_request_received',
    title: 'New Donation Request Received',
    message: `You have received a new donation request (${donation.donationRef}) from ${req.user.fullName}. Please review and accept it.`,
    relatedDonation: donation._id,
    actionUrl
  });

  return sendResponse(res, 201, true, 'Donation request submitted successfully.', { donation });
});

// GET /api/donations/my-donations (Donor)
const getMyDonations = asyncHandler(async (req, res) => {
  const { progress, requestStatus, page = 1, limit = 20 } = req.query;
  const filter = { donor: req.user._id };

  if (progress) filter.currentProgress = progress;
  if (requestStatus) filter.requestStatus = requestStatus;

  const skip = (Number(page) - 1) * Number(limit);
  const [donations, total] = await Promise.all([
    Donation.find(filter)
      .populate(
        'recipient',
        'fullName role ngoProfile.organizationName ngoProfile.address.city beneficiaryProfile.address.city'
      )
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Donation.countDocuments(filter)
  ]);

  // Attach feedback flag for donor convenience
  const donationIds = donations.map((d) => d._id);
  const feedbacks = await Feedback.find({ donation: { $in: donationIds } }).select('donation rating');
  const feedbackMap = new Map(feedbacks.map((f) => [f.donation.toString(), f]));

  const enriched = donations.map((d) => ({
    ...d,
    feedbackSubmitted: feedbackMap.has(d._id.toString()),
    feedbackRating: feedbackMap.get(d._id.toString())?.rating || null
  }));

  return sendResponse(
    res,
    200,
    true,
    'Donor donations retrieved.',
    { donations: enriched },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

// GET /api/donations/recipient-requests (NGO / Beneficiary)
const getRecipientDonations = asyncHandler(async (req, res) => {
  const { requestStatus, progress, page = 1, limit = 20 } = req.query;
  const filter = { recipient: req.user._id };

  if (requestStatus) filter.requestStatus = requestStatus;
  if (progress) filter.currentProgress = progress;

  const skip = (Number(page) - 1) * Number(limit);
  const [donations, total] = await Promise.all([
    Donation.find(filter)
      .populate('donor', 'fullName phone email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Donation.countDocuments(filter)
  ]);

  return sendResponse(
    res,
    200,
    true,
    'Assigned donations retrieved.',
    { donations },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

// GET /api/donations/:donationId (Authorized Donor, Assigned Recipient, or Admin)
const getDonationById = asyncHandler(async (req, res) => {
  const donation = await Donation.findById(req.params.donationId)
    .populate('donor', 'fullName phone email')
    .populate(
      'recipient',
      'fullName role phone email ngoProfile.organizationName ngoProfile.contactPerson ngoProfile.address beneficiaryProfile.address'
    );

  if (!donation) {
    return sendResponse(res, 404, false, 'Donation not found.');
  }

  const userId = req.user._id.toString();
  const isDonor = donation.donor._id.toString() === userId;
  const isRecipient = donation.recipient._id.toString() === userId;
  const isAdmin = req.user.role === 'admin';

  if (!isDonor && !isRecipient && !isAdmin) {
    return sendResponse(res, 403, false, 'Access denied to this donation record.');
  }

  // Filter out unnecessary private recipient fields when donor views
  const donationObj = donation.toObject();
  if (isDonor && !isAdmin && donationObj.recipient) {
    donationObj.recipient = {
      _id: donationObj.recipient._id,
      role: donationObj.recipient.role,
      displayName:
        donationObj.recipient.role === 'ngo'
          ? donationObj.recipient.ngoProfile?.organizationName
          : donationObj.recipient.fullName,
      city:
        donationObj.recipient.role === 'ngo'
          ? donationObj.recipient.ngoProfile?.address?.city
          : donationObj.recipient.beneficiaryProfile?.address?.city
    };
  }

  const feedback = await Feedback.findOne({ donation: donation._id });

  return sendResponse(res, 200, true, 'Donation details retrieved.', {
    donation: donationObj,
    feedback: feedback || null
  });
});

// GET /api/donations/:donationId/items/:itemId/photo (Authorized Donor, Assigned Recipient, or Admin)
const getDonationItemPhoto = asyncHandler(async (req, res) => {
  const { donationId, itemId } = req.params;
  const donation = await Donation.findById(donationId).select('donor recipient items');

  if (!donation) {
    return sendResponse(res, 404, false, 'Donation not found.');
  }

  const userId = req.user._id.toString();
  const isAuthorized =
    req.user.role === 'admin' ||
    donation.donor.toString() === userId ||
    donation.recipient.toString() === userId;

  if (!isAuthorized) {
    return sendResponse(res, 403, false, 'Access denied.');
  }

  const item = donation.items.id(itemId);
  if (!item || !item.photo?.filePath) {
    return sendResponse(res, 404, false, 'Item photo not found.');
  }

  const fullPath = resolveStoredFilePath(item.photo.filePath);
  if (!fullPath || !fs.existsSync(fullPath)) {
    return sendResponse(res, 404, false, 'Photo file not found.');
  }

  res.setHeader('Content-Type', item.photo.mimeType || 'image/jpeg');
  return res.sendFile(fullPath);
});

// PATCH /api/donations/:donationId/accept (Selected Approved Recipient ONLY)
const acceptDonationRequest = asyncHandler(async (req, res) => {
  const donation = await Donation.findOneAndUpdate(
    {
      _id: req.params.donationId,
      recipient: req.user._id,
      requestStatus: 'pending'
    },
    {
      $set: {
        requestStatus: 'accepted',
        currentProgress: 'request_accepted'
      },
      $push: {
        statusHistory: {
          status: 'request_accepted',
          updatedBy: req.user._id,
          updatedAt: new Date(),
          note: 'Donation request accepted by recipient.'
        }
      }
    },
    { new: true }
  );

  if (!donation) {
    const existing = await Donation.findById(req.params.donationId);
    if (!existing) {
      return sendResponse(res, 404, false, 'Donation not found.');
    }
    if (existing.recipient.toString() !== req.user._id.toString()) {
      return sendResponse(res, 403, false, 'Only the assigned recipient can accept this request.');
    }
    return sendResponse(res, 409, false, 'This donation request has already been accepted.');
  }

  await createNotification({
    recipientId: donation.donor,
    type: 'donation_request_accepted',
    title: 'Donation Request Accepted',
    message: `Your donation (${donation.donationRef}) has been accepted! You can now coordinate and confirm the pickup schedule.`,
    relatedDonation: donation._id,
    actionUrl: `/donor/donations/${donation._id}`
  });

  return sendResponse(res, 200, true, 'Donation request accepted successfully.', { donation });
});

// PATCH /api/donations/:donationId/pickup-schedule (Donor or Selected Recipient)
const updatePickupSchedule = asyncHandler(async (req, res) => {
  const { date, timeSlot, reason } = req.body;
  const donation = await Donation.findById(req.params.donationId);

  if (!donation) {
    return sendResponse(res, 404, false, 'Donation not found.');
  }

  const userId = req.user._id.toString();
  const isDonor = donation.donor.toString() === userId;
  const isRecipient = donation.recipient.toString() === userId;

  if (!isDonor && !isRecipient) {
    return sendResponse(res, 403, false, 'Only the donor or assigned recipient can schedule pickup.');
  }

  if (donation.requestStatus !== 'accepted') {
    return sendResponse(
      res,
      400,
      false,
      'Pickup schedule can only be confirmed or rescheduled after the request is accepted.'
    );
  }

  if (['collected', 'distributed'].includes(donation.currentProgress)) {
    return sendResponse(
      res,
      400,
      false,
      'Cannot reschedule pickup after items have already been collected.'
    );
  }

  const newDate = new Date(date);
  const previousSchedule = donation.confirmedPickup?.date
    ? {
        date: donation.confirmedPickup.date,
        timeSlot: donation.confirmedPickup.timeSlot
      }
    : {
        date: donation.preferredPickup.date,
        timeSlot: donation.preferredPickup.timeSlot
      };

  const isFirstConfirmation = !donation.confirmedPickup?.date;

  donation.rescheduleHistory.push({
    previousSchedule,
    updatedSchedule: { date: newDate, timeSlot: timeSlot.trim() },
    changedBy: req.user._id,
    changedByRole: req.user.role,
    reason: reason ? reason.trim() : isFirstConfirmation ? 'Initial pickup schedule confirmed' : 'Pickup rescheduled',
    changedAt: new Date()
  });

  donation.confirmedPickup = {
    date: newDate,
    timeSlot: timeSlot.trim(),
    confirmedAt: new Date(),
    confirmedBy: req.user._id
  };

  if (donation.currentProgress === 'request_accepted') {
    donation.currentProgress = 'pickup_scheduled';
    donation.statusHistory.push({
      status: 'pickup_scheduled',
      updatedBy: req.user._id,
      updatedAt: new Date(),
      note: `Pickup scheduled for ${newDate.toISOString().slice(0, 10)} (${timeSlot.trim()}).`
    });
  } else {
    donation.statusHistory.push({
      status: 'pickup_scheduled',
      updatedBy: req.user._id,
      updatedAt: new Date(),
      note: `Pickup rescheduled to ${newDate.toISOString().slice(0, 10)} (${timeSlot.trim()}).`
    });
  }

  await donation.save();

  const notifType = isFirstConfirmation ? 'pickup_scheduled' : 'pickup_rescheduled';
  const notifTitle = isFirstConfirmation ? 'Pickup Schedule Confirmed' : 'Pickup Schedule Updated';
  const notifMessage = `Pickup for donation ${donation.donationRef} is scheduled for ${newDate.toDateString()} (${timeSlot.trim()}).`;

  // Notify both donor and recipient
  await Promise.all([
    createNotification({
      recipientId: donation.donor,
      type: notifType,
      title: notifTitle,
      message: notifMessage,
      relatedDonation: donation._id,
      actionUrl: `/donor/donations/${donation._id}`
    }),
    createNotification({
      recipientId: donation.recipient,
      type: notifType,
      title: notifTitle,
      message: notifMessage,
      relatedDonation: donation._id,
      actionUrl:
        donation.recipientRole === 'ngo'
          ? `/ngo/donations/${donation._id}`
          : `/beneficiary/donations/${donation._id}`
    })
  ]);

  return sendResponse(res, 200, true, 'Pickup schedule updated successfully.', { donation });
});

// PATCH /api/donations/:donationId/collected (Selected Recipient ONLY)
const markDonationCollected = asyncHandler(async (req, res) => {
  const { note } = req.body;
  const donation = await Donation.findById(req.params.donationId);

  if (!donation) {
    return sendResponse(res, 404, false, 'Donation not found.');
  }

  if (donation.recipient.toString() !== req.user._id.toString()) {
    return sendResponse(res, 403, false, 'Only the assigned recipient can mark items as collected.');
  }

  if (!['request_accepted', 'pickup_scheduled'].includes(donation.currentProgress)) {
    return sendResponse(
      res,
      400,
      false,
      `Cannot mark as collected from current progress "${donation.currentProgress}".`
    );
  }

  donation.currentProgress = 'collected';
  donation.statusHistory.push({
    status: 'collected',
    updatedBy: req.user._id,
    updatedAt: new Date(),
    note: note ? note.trim() : 'Items physically collected by recipient.'
  });

  await donation.save();

  await createNotification({
    recipientId: donation.donor,
    type: 'donation_collected',
    title: 'Donation Collected',
    message: `Your donated items (${donation.donationRef}) have been collected by the recipient.`,
    relatedDonation: donation._id,
    actionUrl: `/donor/donations/${donation._id}`
  });

  return sendResponse(res, 200, true, 'Donation marked as collected.', { donation });
});

// PATCH /api/donations/:donationId/distributed (Selected Recipient ONLY)
const markDonationDistributed = asyncHandler(async (req, res) => {
  const { note } = req.body;
  const donation = await Donation.findById(req.params.donationId);

  if (!donation) {
    return sendResponse(res, 404, false, 'Donation not found.');
  }

  if (donation.recipient.toString() !== req.user._id.toString()) {
    return sendResponse(res, 403, false, 'Only the assigned recipient can mark items as distributed.');
  }

  if (donation.currentProgress !== 'collected') {
    return sendResponse(
      res,
      400,
      false,
      'Donation must be marked Collected before it can be marked Distributed.'
    );
  }

  donation.currentProgress = 'distributed';
  donation.statusHistory.push({
    status: 'distributed',
    updatedBy: req.user._id,
    updatedAt: new Date(),
    note: note ? note.trim() : 'Items distributed by recipient.'
  });

  await donation.save();

  await createNotification({
    recipientId: donation.donor,
    type: 'donation_distributed',
    title: 'Donation Distributed',
    message: `Your donation (${donation.donationRef}) has been marked as distributed! You can now share your feedback.`,
    relatedDonation: donation._id,
    actionUrl: `/donor/donations/${donation._id}`
  });

  return sendResponse(res, 200, true, 'Donation marked as distributed.', { donation });
});

// GET /api/donations/admin/all (Admin)
const getAllDonationsAdmin = asyncHandler(async (req, res) => {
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
    'All donations retrieved.',
    { donations },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

module.exports = {
  createDonation,
  getMyDonations,
  getRecipientDonations,
  getDonationById,
  getDonationItemPhoto,
  acceptDonationRequest,
  updatePickupSchedule,
  markDonationCollected,
  markDonationDistributed,
  getAllDonationsAdmin
};
