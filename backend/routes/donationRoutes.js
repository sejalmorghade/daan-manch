const express = require('express');
const router = express.Router();
const donationController = require('../controllers/donationController');
const { protect } = require('../middleware/authMiddleware');
const { allowRoles, requireApprovedRecipient } = require('../middleware/roleMiddleware');
const { uploadDonationPhotos, validateUploadedMagicBytes } = require('../middleware/uploadMiddleware');
const { submissionLimiter } = require('../middleware/rateLimitMiddleware');
const { validateRequest } = require('../middleware/validationMiddleware');
const { pickupScheduleValidator, statusNoteValidator } = require('../validators/donationValidator');

router.use(protect);

router.post(
  '/',
  allowRoles('donor'),
  submissionLimiter,
  uploadDonationPhotos.any(),
  validateUploadedMagicBytes,
  donationController.createDonation
);

router.get('/my-donations', allowRoles('donor'), donationController.getMyDonations);
router.get(
  '/recipient-requests',
  allowRoles('ngo', 'beneficiary'),
  requireApprovedRecipient,
  donationController.getRecipientDonations
);
router.get('/admin/all', allowRoles('admin'), donationController.getAllDonationsAdmin);

router.get('/:donationId', donationController.getDonationById);
router.get('/:donationId/items/:itemId/photo', donationController.getDonationItemPhoto);

router.patch(
  '/:donationId/accept',
  allowRoles('ngo', 'beneficiary'),
  requireApprovedRecipient,
  donationController.acceptDonationRequest
);

router.patch(
  '/:donationId/pickup-schedule',
  allowRoles('donor', 'ngo', 'beneficiary'),
  pickupScheduleValidator,
  validateRequest,
  donationController.updatePickupSchedule
);

router.patch(
  '/:donationId/collected',
  allowRoles('ngo', 'beneficiary'),
  requireApprovedRecipient,
  statusNoteValidator,
  validateRequest,
  donationController.markDonationCollected
);

router.patch(
  '/:donationId/distributed',
  allowRoles('ngo', 'beneficiary'),
  requireApprovedRecipient,
  statusNoteValidator,
  validateRequest,
  donationController.markDonationDistributed
);

module.exports = router;
