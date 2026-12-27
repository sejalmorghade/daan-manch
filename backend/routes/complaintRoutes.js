const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const { uploadComplaintAttachment, validateUploadedMagicBytes } = require('../middleware/uploadMiddleware');
const { submissionLimiter } = require('../middleware/rateLimitMiddleware');
const { validateRequest } = require('../middleware/validationMiddleware');
const {
  createComplaintValidator,
  updateComplaintStatusValidator
} = require('../validators/complaintValidator');

router.use(protect);

router.post(
  '/',
  allowRoles('donor', 'ngo', 'beneficiary'),
  submissionLimiter,
  uploadComplaintAttachment.single('attachment'),
  validateUploadedMagicBytes,
  createComplaintValidator,
  validateRequest,
  complaintController.createComplaint
);

router.get(
  '/my-complaints',
  allowRoles('donor', 'ngo', 'beneficiary'),
  complaintController.getMyComplaints
);

router.get('/admin/all', allowRoles('admin'), complaintController.getAllComplaintsAdmin);
router.get('/:complaintId', complaintController.getComplaintById);
router.get('/:complaintId/attachment', complaintController.getComplaintAttachment);

router.patch(
  '/:complaintId/status',
  allowRoles('admin'),
  updateComplaintStatusValidator,
  validateRequest,
  complaintController.updateComplaintStatus
);

module.exports = router;
