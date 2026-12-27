const path = require('path');
const fs = require('fs');
const Complaint = require('../models/Complaint');
const Donation = require('../models/Donation');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');
const { generateReferenceCode } = require('../utils/sanitize');
const { UPLOAD_SUBDIRS, resolveStoredFilePath, deleteFileSafely } = require('../utils/fileHelper');
const { createNotification, notifyAdmins } = require('../services/notificationService');

// POST /api/complaints (Donor / NGO / Beneficiary)
const createComplaint = asyncHandler(async (req, res) => {
  const { subject, description, relatedDonation } = req.body;
  const file = req.file || null;

  if (relatedDonation) {
    const donation = await Donation.findById(relatedDonation).select('donor recipient');
    if (!donation) {
      if (file) deleteFileSafely(path.join(UPLOAD_SUBDIRS.complaints, file.filename));
      return sendResponse(res, 404, false, 'Related donation not found.');
    }
    const uid = req.user._id.toString();
    if (donation.donor.toString() !== uid && donation.recipient.toString() !== uid) {
      if (file) deleteFileSafely(path.join(UPLOAD_SUBDIRS.complaints, file.filename));
      return sendResponse(res, 403, false, 'You are not associated with this donation.');
    }
  }

  const complaint = await Complaint.create({
    complaintRef: generateReferenceCode('CMP'),
    submittedBy: req.user._id,
    submittedByRole: req.user.role,
    subject: subject.trim(),
    description: description.trim(),
    relatedDonation: relatedDonation || null,
    attachment: file
      ? {
          fileName: file.originalname,
          filePath: path.join(UPLOAD_SUBDIRS.complaints, file.filename),
          mimeType: file.mimetype,
          size: file.size,
          uploadedAt: new Date()
        }
      : undefined,
    status: 'pending'
  });

  await createNotification({
    recipientId: req.user._id,
    recipientEmail: req.user.email,
    recipientName: req.user.fullName,
    type: 'complaint_submitted',
    title: 'Complaint Submitted',
    message: `Your complaint (${complaint.complaintRef}) has been submitted and is pending administrator review.`,
    relatedComplaint: complaint._id,
    actionUrl: `/${req.user.role}/complaints`
  });

  await notifyAdmins({
    type: 'complaint_submitted',
    title: 'New Platform Complaint',
    message: `A new complaint (${complaint.complaintRef}) was submitted by ${req.user.fullName} (${req.user.role}).`,
    relatedComplaint: complaint._id,
    actionUrl: '/admin/complaints'
  });

  return sendResponse(res, 201, true, 'Complaint submitted successfully.', { complaint });
});

// GET /api/complaints/my-complaints (Donor / NGO / Beneficiary)
const getMyComplaints = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = { submittedBy: req.user._id };
  if (status && ['pending', 'in_progress', 'resolved'].includes(status)) {
    filter.status = status;
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [complaints, total] = await Promise.all([
    Complaint.find(filter)
      .populate('relatedDonation', 'donationRef')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Complaint.countDocuments(filter)
  ]);

  return sendResponse(
    res,
    200,
    true,
    'Your complaints retrieved.',
    { complaints },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

// GET /api/complaints/admin/all (Admin)
const getAllComplaintsAdmin = asyncHandler(async (req, res) => {
  const { status, role, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status && ['pending', 'in_progress', 'resolved'].includes(status)) {
    filter.status = status;
  }
  if (role && ['donor', 'ngo', 'beneficiary'].includes(role)) {
    filter.submittedByRole = role;
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [complaints, total] = await Promise.all([
    Complaint.find(filter)
      .populate('submittedBy', 'fullName email role ngoProfile.organizationName')
      .populate('relatedDonation', 'donationRef')
      .populate('resolvedBy', 'fullName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Complaint.countDocuments(filter)
  ]);

  return sendResponse(
    res,
    200,
    true,
    'All complaints retrieved.',
    { complaints },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

// GET /api/complaints/:complaintId (Owner or Admin)
const getComplaintById = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.complaintId)
    .populate('submittedBy', 'fullName email role ngoProfile.organizationName')
    .populate('relatedDonation', 'donationRef')
    .populate('resolvedBy', 'fullName');

  if (!complaint) {
    return sendResponse(res, 404, false, 'Complaint not found.');
  }

  const isOwner = complaint.submittedBy._id.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    return sendResponse(res, 403, false, 'Access denied to this complaint.');
  }

  return sendResponse(res, 200, true, 'Complaint details retrieved.', { complaint });
});

// GET /api/complaints/:complaintId/attachment (Owner or Admin)
const getComplaintAttachment = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.complaintId).select('submittedBy attachment');
  if (!complaint) {
    return sendResponse(res, 404, false, 'Complaint not found.');
  }

  const isOwner = complaint.submittedBy.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    return sendResponse(res, 403, false, 'Access denied.');
  }

  if (!complaint.attachment?.filePath) {
    return sendResponse(res, 404, false, 'No attachment found for this complaint.');
  }

  const fullPath = resolveStoredFilePath(complaint.attachment.filePath);
  if (!fullPath || !fs.existsSync(fullPath)) {
    return sendResponse(res, 404, false, 'Attachment file not found on storage.');
  }

  res.setHeader('Content-Type', complaint.attachment.mimeType || 'application/octet-stream');
  res.setHeader(
    'Content-Disposition',
    `inline; filename="${encodeURIComponent(complaint.attachment.fileName)}"`
  );
  return res.sendFile(fullPath);
});

// PATCH /api/complaints/:complaintId/status (Admin)
const updateComplaintStatus = asyncHandler(async (req, res) => {
  const { status, adminNotes } = req.body;
  const complaint = await Complaint.findById(req.params.complaintId);

  if (!complaint) {
    return sendResponse(res, 404, false, 'Complaint not found.');
  }

  complaint.status = status;
  if (adminNotes !== undefined) {
    complaint.adminNotes = adminNotes.trim();
  }

  if (status === 'resolved') {
    complaint.resolvedBy = req.user._id;
    complaint.resolvedAt = new Date();
  }

  await complaint.save();

  const statusLabel =
    status === 'in_progress' ? 'In Progress' : status === 'resolved' ? 'Resolved' : 'Pending';

  await createNotification({
    recipientId: complaint.submittedBy,
    type: 'complaint_status_updated',
    title: 'Complaint Status Updated',
    message: `Your complaint (${complaint.complaintRef}) status has been updated to ${statusLabel}.`,
    relatedComplaint: complaint._id,
    actionUrl: `/${complaint.submittedByRole}/complaints`
  });

  return sendResponse(res, 200, true, 'Complaint status updated successfully.', { complaint });
});

module.exports = {
  createComplaint,
  getMyComplaints,
  getAllComplaintsAdmin,
  getComplaintById,
  getComplaintAttachment,
  updateComplaintStatus
};
