const Feedback = require('../models/Feedback');
const Donation = require('../models/Donation');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

// POST /api/feedback (Donor)
const submitFeedback = asyncHandler(async (req, res) => {
  const { donationId, rating, comment } = req.body;

  const donation = await Donation.findById(donationId);
  if (!donation) {
    return sendResponse(res, 404, false, 'Donation not found.');
  }

  if (donation.donor.toString() !== req.user._id.toString()) {
    return sendResponse(res, 403, false, 'You can only submit feedback for your own donations.');
  }

  if (donation.currentProgress !== 'distributed') {
    return sendResponse(
      res,
      400,
      false,
      'Feedback can only be submitted after the donation has been marked Distributed.'
    );
  }

  const existingFeedback = await Feedback.findOne({ donation: donation._id });
  if (existingFeedback) {
    return sendResponse(res, 409, false, 'Feedback has already been submitted for this donation.');
  }

  const feedback = await Feedback.create({
    donation: donation._id,
    donor: req.user._id,
    rating: Number(rating),
    comment: comment ? comment.trim() : ''
  });

  return sendResponse(res, 201, true, 'Thank you! Your feedback has been submitted.', { feedback });
});

// GET /api/feedback/my-feedback (Donor)
const getMyFeedback = asyncHandler(async (req, res) => {
  const feedbacks = await Feedback.find({ donor: req.user._id })
    .populate({
      path: 'donation',
      select: 'donationRef currentProgress createdAt recipient',
      populate: {
        path: 'recipient',
        select: 'fullName role ngoProfile.organizationName'
      }
    })
    .sort({ createdAt: -1 });

  return sendResponse(res, 200, true, 'Donor feedback retrieved.', { feedbacks });
});

// GET /api/feedback/admin/all (Admin)
const getAllFeedbackAdmin = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const [feedbacks, total, stats] = await Promise.all([
    Feedback.find()
      .populate('donor', 'fullName email')
      .populate({
        path: 'donation',
        select: 'donationRef currentProgress recipient',
        populate: {
          path: 'recipient',
          select: 'fullName role ngoProfile.organizationName'
        }
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Feedback.countDocuments(),
    Feedback.aggregate([
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating' },
          totalRatings: { $sum: 1 }
        }
      }
    ])
  ]);

  const summary = stats[0] || { averageRating: 0, totalRatings: 0 };

  return sendResponse(
    res,
    200,
    true,
    'All feedback retrieved.',
    {
      feedbacks,
      summary: {
        averageRating: Number((summary.averageRating || 0).toFixed(2)),
        totalRatings: summary.totalRatings || 0
      }
    },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

module.exports = {
  submitFeedback,
  getMyFeedback,
  getAllFeedbackAdmin
};
